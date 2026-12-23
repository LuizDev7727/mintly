import { logger, schemaTask, wait } from "@trigger.dev/sdk";
import { generateAudioSchema } from "@/schemas/generate-audio.schema.ts";
import { getInfisicalSecret } from "@/utils/infisical/get-infisical-secret.ts";

type ModalGenerateAudioCallbackPayload = {
  status: "SUCCESS" | "ERROR";
  audio_url?: string;
  output_key?: string;
  size?: number;
  error?: string;
  cost: {
    amount: number;
    currency: string;
  };
};

export const generateAudioTask = schemaTask({
  id: "generate-audio",
  schema: generateAudioSchema,

  // Só conta tempo de computação: o tempo suspenso em wait.forToken não entra.
  // O cold start do Modal (warm-up do VoxCPM2) leva ~2 min.
  maxDuration: 300,
  run: async (payload) => {
    const {
      text,
      voiceDescription
    } = payload;

    const token = await wait.createToken({
      timeout: "10m",
    });

    const modalGenerateAudioUrl = await getInfisicalSecret({
      secretName: "MODAL_GENERATE_AUDIO_URL",
    });

    const response = await fetch(modalGenerateAudioUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        text,
        voice_description: voiceDescription,
        callback_url: token.url,
      }),
    });

    if (!response.ok) {
      throw new Error(`Modal generate-audio request failed: ${response.status}`);
    }

    const result = await wait
      .forToken<ModalGenerateAudioCallbackPayload>(token)
      .unwrap();

    logger.log("Result: ", { result });

    if (result.status === "ERROR" || !result.audio_url || !result.output_key) {
      throw new Error(result.error ?? "Audio generation failed");
    }

    return {
      audioUrl: result.audio_url,
      outputKey: result.output_key,
      size: result.size ?? null,
    };
  },
});
