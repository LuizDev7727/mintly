type MediaInfo = {
  duration: number | null;
  width: number | null;
  height: number | null;
};

const EMPTY_INFO: MediaInfo = { duration: null, width: null, height: null };

// Lê duração e dimensões no próprio navegador. Se o arquivo não abrir, o post
// continua valendo: só ficam sem esses detalhes.
export function readMediaInfo(file: File, url: string): Promise<MediaInfo> {
  return new Promise((resolve) => {
    if (file.type.startsWith("image/")) {
      const image = new Image();
      image.onload = () =>
        resolve({
          duration: null,
          width: image.naturalWidth,
          height: image.naturalHeight,
        });
      image.onerror = () => resolve(EMPTY_INFO);
      image.src = url;
      return;
    }

    const video = document.createElement("video");
    video.preload = "metadata";
    video.onloadedmetadata = () =>
      resolve({
        duration: video.duration,
        width: video.videoWidth,
        height: video.videoHeight,
      });
    video.onerror = () => resolve(EMPTY_INFO);
    video.src = url;
  });
}
