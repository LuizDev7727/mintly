"""
Modal app responsável por gerar áudio (text-to-speech) usando o VoxCPM2
(https://huggingface.co/openbmb/VoxCPM2): 2B parâmetros, 30 idiomas, saída
em 48kHz, com voice design (descrição da voz em linguagem natural) e clonagem
de voz a partir de um áudio de referência.

Recebe um texto e uma callback_url, gera o áudio, sobe o resultado pro R2 e
envia a URL do áudio (ou o erro) para a callback_url informada, no mesmo
padrão de waitpoint dos outros serviços (ver main.py / transcribe_audio.py /
generate_text.py).

Deploy:
    cd py
    modal deploy generate_audio.py

Requer um Modal Secret chamado "mintly-generate-audio-secret" com:
    R2_ENDPOINT, R2_ACCESS_KEY_ID, R2_SECRET_ACCESS_KEY, R2_BUCKET_NAME
    HF_TOKEN (opcional — acelera o download do modelo; VoxCPM2 não é gated)
"""

import os
import pathlib
import shutil
import time
import uuid

import modal
import requests
from fastapi import status
from fastapi.responses import JSONResponse
from pydantic import BaseModel

MODEL_NAME = "openbmb/VoxCPM2"

# Duração máxima da URL pré-assinada (limite do S3/R2 é 7 dias).
PRESIGNED_URL_EXPIRES_SECONDS = 7 * 24 * 60 * 60

# Preço por segundo de GPU no Modal (https://modal.com/pricing), usado pra
# reportar o custo real de cada job pro Trigger.dev via callback_url.
# O VoxCPM2 usa ~8GB de VRAM, cabe folgado na A10G.
GPU_TYPE = "A10G"
GPU_PRICE_PER_SECOND_USD = {
    "T4": 0.000164,
    "L4": 0.000222,
    "A10G": 0.000306,
    "A100-40GB": 0.000583,
    "A100-80GB": 0.000694,
}

generate_audio_image = (
    modal.Image.debian_slim(python_version="3.11")
    .apt_install("ffmpeg", "libsndfile1")
    .pip_install(
        # transformers (dependência do voxcpm) exige torch >= 2.6, e o torch
        # 2.6 não tem build cu121 (só cu124/cu126).
        "torch==2.6.0",
        "torchaudio==2.6.0",
        index_url="https://download.pytorch.org/whl/cu124",
    )
    .pip_install(
        "voxcpm",
        "soundfile",
        "boto3",
        "fastapi[standard]",
    )
)

app = modal.App("mintly-generate-audio", image=generate_audio_image)

# Cacheia os pesos do modelo num Volume para não baixar de novo a cada cold start.
model_volume = modal.Volume.from_name("voxcpm-models", create_if_missing=True)


class GenerateAudioRequest(BaseModel):
    text: str
    callback_url: str
    # Voice design: descrição da voz em linguagem natural (gênero, idade, tom,
    # ritmo...). Ignorada se reference_audio_url for enviado.
    voice_description: str | None = None
    # Clonagem de voz: URL de um áudio curto da voz a ser clonada.
    reference_audio_url: str | None = None
    # Transcrição exata do reference_audio_url. Quando enviada, usa "ultimate
    # cloning" (continuação de áudio), com fidelidade máxima.
    reference_text: str | None = None
    # Estilo na clonagem (ex: "slightly faster, cheerful tone").
    style: str | None = None
    cfg_value: float = 2.0
    inference_timesteps: int = 10


def download_file(url: str, destination: pathlib.Path) -> None:
    response = requests.get(url, stream=True, timeout=60)
    response.raise_for_status()
    with open(destination, "wb") as f:
        for chunk in response.iter_content(chunk_size=8192):
            f.write(chunk)


def build_prompt_text(request: GenerateAudioRequest) -> str:
    # VoxCPM2 recebe a descrição de voz/estilo entre parênteses no início do texto.
    if request.reference_audio_url:
        control = request.style
    else:
        control = request.voice_description

    control = (control or "").strip()
    if control:
        return f"({control}){request.text}"

    return request.text


@app.cls(
    gpu=GPU_TYPE,
    timeout=600,
    retries=0,
    scaledown_window=20,
    volumes={"/cache": model_volume},
    secrets=[modal.Secret.from_name("mintly-generate-audio-secret")],
)
class AudioGenerationService:
    @modal.enter()
    def setup(self):
        # Precisa ser setado antes de qualquer download de modelo. Mesma razão
        # dos outros serviços: o Volume só monta em paths vazios, e
        # "/root/.cache" já vem com conteúdo da build da imagem.
        os.environ.setdefault("HF_HOME", "/cache/huggingface")

        import boto3
        from botocore.config import Config
        from voxcpm import VoxCPM

        self.s3_client = boto3.client(
            "s3",
            endpoint_url=os.environ["R2_ENDPOINT"],
            aws_access_key_id=os.environ["R2_ACCESS_KEY_ID"],
            aws_secret_access_key=os.environ["R2_SECRET_ACCESS_KEY"],
            # URLs pré-assinadas: o R2 só aceita SigV4 (o boto3 usaria SigV2
            # por padrão num endpoint custom) e região "auto".
            region_name="auto",
            config=Config(signature_version="s3v4"),
        )
        self.bucket_name = os.environ["R2_BUCKET_NAME"]

        print(f"⚡ Loading {MODEL_NAME}...")
        self.model = VoxCPM.from_pretrained(MODEL_NAME, load_denoiser=False)

    def _generate(
        self,
        request: GenerateAudioRequest,
        base_dir: pathlib.Path,
        output_path: pathlib.Path,
    ) -> None:
        import soundfile as sf

        generate_kwargs = {
            "text": build_prompt_text(request),
            "cfg_value": request.cfg_value,
            "inference_timesteps": request.inference_timesteps,
        }

        if request.reference_audio_url:
            reference_path = base_dir / "reference.audio"
            download_file(request.reference_audio_url, reference_path)

            generate_kwargs["reference_wav_path"] = str(reference_path)
            if request.reference_text:
                generate_kwargs["prompt_wav_path"] = str(reference_path)
                generate_kwargs["prompt_text"] = request.reference_text

        wav = self.model.generate(**generate_kwargs)
        sf.write(str(output_path), wav, self.model.tts_model.sample_rate)

    def _build_audio_url(self, output_key: str) -> str:
        # URL montada em cima do R2_ENDPOINT (o client S3 usa esse endpoint).
        # O endpoint da API S3 do R2 não é público, então a URL vai assinada.
        return self.s3_client.generate_presigned_url(
            "get_object",
            Params={"Bucket": self.bucket_name, "Key": output_key},
            ExpiresIn=PRESIGNED_URL_EXPIRES_SECONDS,
        )

    @modal.method()
    def run_generation_job(self, request: GenerateAudioRequest) -> None:
        run_id = str(uuid.uuid4())
        base_dir = pathlib.Path("/tmp") / run_id
        base_dir.mkdir(parents=True, exist_ok=True)

        started_at = time.monotonic()

        output_key = f"audios/{run_id}.wav"
        result = {"output_key": output_key}

        try:
            output_path = base_dir / "output.wav"
            print("🎙️ Generating audio...")
            self._generate(request, base_dir, output_path)

            result["size"] = output_path.stat().st_size
            print(f"✅ Audio generated ({result['size']} bytes), uploading to R2...")

            self.s3_client.upload_file(
                str(output_path),
                self.bucket_name,
                output_key,
                ExtraArgs={"ContentType": "audio/wav"},
            )

            result["audio_url"] = self._build_audio_url(output_key)
            result["status"] = "SUCCESS"
        except Exception as error:
            print(f"❌ Generation job failed: {error!r}")
            result["status"] = "ERROR"
            result["error"] = str(error)
        finally:
            shutil.rmtree(base_dir, ignore_errors=True)

        # GPU é cobrada do início ao fim da execução, sucesso ou erro —
        # reporta o custo real pro Trigger.dev poder repassar pro Polar.
        elapsed_seconds = time.monotonic() - started_at
        result["cost"] = {
            "amount": round(elapsed_seconds * GPU_PRICE_PER_SECOND_USD[GPU_TYPE] * 100, 4),
            "currency": "usd",
        }

        try:
            response = requests.post(request.callback_url, json=result, timeout=30)
            print(f"📨 Callback sent: {response.status_code}")
        except requests.RequestException as error:
            print(f"Failed to call back {request.callback_url}: {error}")

    @modal.fastapi_endpoint(method="POST")
    def generate_audio_request(self, request: GenerateAudioRequest):
        self.run_generation_job.spawn(request)

        return JSONResponse(
            status_code=status.HTTP_202_ACCEPTED,
            content={"status": "ACCEPTED"},
        )
