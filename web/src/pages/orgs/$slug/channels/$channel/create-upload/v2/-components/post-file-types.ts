// Tipos de arquivo que um post aceita. Os mesmos da página atual de criação.
const VIDEO_TYPES = ["video/mp4"];
const IMAGE_TYPES = ["image/jpeg", "image/png", "image/webp"];

export const POST_FILE_ACCEPT = [
  ".mp4,video/mp4",
  ".jpg,.jpeg,image/jpeg",
  ".png,image/png",
  ".webp,image/webp",
].join(",");

export function isSupportedPostFile(file: Pick<File, "type">) {
  return VIDEO_TYPES.includes(file.type) || IMAGE_TYPES.includes(file.type);
}
