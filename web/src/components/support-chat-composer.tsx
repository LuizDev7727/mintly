import { useEffect, useRef, useState } from "react";
import { ArrowUp, Camera, Square, Upload, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { SupportChatDraftAttachment } from "@/hooks/use-support-chat";

type SupportChatComposerProps = {
  attachment: SupportChatDraftAttachment | null;
  isAnswering: boolean;
  isUploading: boolean;
  isDisabled: boolean;
  isDraggingFile: boolean;
  onSend: (text: string) => void;
  onStop: () => void;
  onAttach: (file: File) => void;
  onRemoveAttachment: () => void;
  onDropFile: (file: File) => void;
};

export function SupportChatComposer({
  attachment,
  isAnswering,
  isUploading,
  isDisabled,
  isDraggingFile,
  onSend,
  onStop,
  onAttach,
  onRemoveAttachment,
  onDropFile,
}: SupportChatComposerProps) {
  const [text, setText] = useState("");
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const hasContent = text.trim().length > 0 || attachment !== null;
  const canSend = hasContent && !isAnswering && !isUploading && !isDisabled;

  useEffect(() => {
    const textarea = textareaRef.current;

    if (!textarea) {
      return;
    }

    textarea.style.height = "auto";
    textarea.style.height = `${Math.min(textarea.scrollHeight, 160)}px`;
  }, [text]);

  function handleSend() {
    if (!canSend) {
      return;
    }

    onSend(text);
    setText("");
  }

  function handleKeyDown(event: React.KeyboardEvent<HTMLTextAreaElement>) {
    if (event.key === "Enter" && !event.shiftKey) {
      event.preventDefault();
      handleSend();
    }
  }

  function handleFileChange(event: React.ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];

    if (file) {
      onAttach(file);
    }

    event.target.value = "";
  }

  function handleDrop(event: React.DragEvent<HTMLDivElement>) {
    event.preventDefault();
    const file = event.dataTransfer.files?.[0];

    if (file) {
      onDropFile(file);
    }
  }

  if (isDraggingFile) {
    return (
      <div
        onDrop={handleDrop}
        onDragOver={(event) => event.preventDefault()}
        className="flex flex-col items-center gap-1 rounded-2xl border border-dashed border-primary/60 bg-primary/5 px-4 py-5 text-center"
      >
        <p className="text-sm font-semibold">Drop a screenshot here or browse</p>
        <p className="text-xs text-muted-foreground">PNG or JPG, up to 10 MB</p>
        <span className="mt-2 flex size-8 items-center justify-center rounded-full bg-primary text-primary-foreground">
          <Upload className="size-4" />
        </span>
      </div>
    );
  }

  return (
    <div
      data-disabled={isDisabled}
      className="flex flex-col gap-2 rounded-2xl border bg-card p-3 transition-colors focus-within:border-ring data-[disabled=true]:opacity-50"
    >
      {attachment && (
        <div className="flex w-fit max-w-full items-center gap-2 rounded-lg border bg-background py-1 pr-1.5 pl-1">
          {isUploading ? (
            <span className="size-5 animate-spin rounded-full border-2 border-muted-foreground/30 border-t-primary" />
          ) : (
            <img
              src={attachment.previewUrl}
              alt=""
              className="size-5 rounded object-cover"
            />
          )}
          <span className="truncate text-xs">{attachment.name}</span>
          {isUploading && (
            <span className="text-xs text-muted-foreground">
              {attachment.progress}%
            </span>
          )}
          <button
            type="button"
            onClick={onRemoveAttachment}
            className="cursor-pointer text-muted-foreground hover:text-foreground"
          >
            <X className="size-3" />
            <span className="sr-only">Remove attachment</span>
          </button>
        </div>
      )}

      <textarea
        ref={textareaRef}
        rows={1}
        value={text}
        disabled={isDisabled}
        placeholder="How can I help?"
        onChange={(event) => setText(event.target.value)}
        onKeyDown={handleKeyDown}
        className="max-h-40 min-h-9 w-full resize-none bg-transparent px-0.5 py-1 text-sm outline-none placeholder:text-muted-foreground disabled:cursor-not-allowed"
      />

      <div className="flex items-center justify-between">
        <Button
          type="button"
          variant="ghost"
          size="icon-sm"
          disabled={isDisabled}
          className="rounded-full text-muted-foreground"
          onClick={() => fileInputRef.current?.click()}
        >
          <Camera />
          <span className="sr-only">Attach a screenshot</span>
        </Button>

        {isAnswering ? (
          <Button
            type="button"
            size="icon"
            className="rounded-full bg-foreground text-background hover:bg-foreground/80"
            onClick={onStop}
          >
            <Square className="size-3 fill-current" />
            <span className="sr-only">Stop answering</span>
          </Button>
        ) : (
          <Button
            type="button"
            size="icon"
            variant={canSend ? "default" : "secondary"}
            disabled={!canSend}
            className="rounded-full"
            onClick={handleSend}
          >
            <ArrowUp />
            <span className="sr-only">Send message</span>
          </Button>
        )}
      </div>

      <input
        ref={fileInputRef}
        type="file"
        accept="image/png,image/jpeg"
        className="hidden"
        onChange={handleFileChange}
      />
    </div>
  );
}
