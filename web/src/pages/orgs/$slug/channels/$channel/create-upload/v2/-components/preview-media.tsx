import type { PostFile } from "./create-posts-types";

type PreviewMediaProps = {
  file: PostFile | null;
  className?: string;
};

export function PreviewMedia({ file, className }: PreviewMediaProps) {
  if (!file) {
    return (
      <div
        className={`flex items-center justify-center bg-neutral-900 px-8 text-center text-xs text-neutral-500 ${className ?? ""}`}
      >
        Add a file to see how the post will look.
      </div>
    );
  }

  if (file.kind === "image") {
    return <img src={file.previewUrl} alt="" className={`object-cover ${className ?? ""}`} />;
  }

  return (
    <video
      key={file.id}
      src={file.previewUrl}
      muted
      loop
      autoPlay
      playsInline
      className={`object-cover ${className ?? ""}`}
    />
  );
}
