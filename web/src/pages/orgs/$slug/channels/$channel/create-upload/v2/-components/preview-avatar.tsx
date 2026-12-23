type PreviewAvatarProps = {
  name: string;
  avatarUrl: string | null;
  className?: string;
};

export function PreviewAvatar({ name, avatarUrl, className }: PreviewAvatarProps) {
  if (avatarUrl) {
    return <img src={avatarUrl} alt="" className={`rounded-full object-cover ${className ?? ""}`} />;
  }

  return (
    <span
      className={`flex items-center justify-center rounded-full bg-neutral-700 text-[10px] font-semibold text-white ${className ?? ""}`}
    >
      {name.slice(0, 2).toUpperCase()}
    </span>
  );
}
