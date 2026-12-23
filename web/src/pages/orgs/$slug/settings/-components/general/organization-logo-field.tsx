import { useRef } from "react";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { getInitials } from "@/utils/get-initials";

type OrganizationLogoFieldProps = {
  name: string;
  logoUrl: string | null;
  previewUrl: string | null;
  onFileChange: (file: File | null) => void;
};

export function OrganizationLogoField({
  name,
  logoUrl,
  previewUrl,
  onFileChange,
}: OrganizationLogoFieldProps) {
  const inputRef = useRef<HTMLInputElement>(null);

  const hasPendingFile = previewUrl !== null;

  function handleFileChange(event: React.ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0] ?? null;
    onFileChange(file);
  }

  function handleRemove() {
    onFileChange(null);
    if (inputRef.current) {
      inputRef.current.value = "";
    }
  }

  return (
    <div className="flex items-center gap-4">
      <Avatar className="size-16 rounded-xl after:rounded-xl">
        <AvatarImage
          src={previewUrl ?? logoUrl ?? undefined}
          className="rounded-xl"
        />
        <AvatarFallback className="rounded-xl text-lg">
          {getInitials(name)}
        </AvatarFallback>
      </Avatar>
      <div className="flex min-w-0 flex-1 flex-col gap-0.5">
        <p className="text-sm font-medium">Organization logo</p>
        <p className="text-xs text-muted-foreground">
          PNG, JPEG, SVG (less than 5MB)
        </p>
      </div>
      <div className="flex items-center gap-2">
        {hasPendingFile && (
          <Button type="button" variant="ghost" size="sm" onClick={handleRemove}>
            Remove
          </Button>
        )}
        <Button
          type="button"
          variant="outline"
          size="sm"
          onClick={() => inputRef.current?.click()}
        >
          Upload
        </Button>
      </div>
      <input
        ref={inputRef}
        type="file"
        accept="image/png,image/jpeg,image/svg+xml"
        className="hidden"
        onChange={handleFileChange}
      />
    </div>
  );
}
