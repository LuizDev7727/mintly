import { Button } from "@/components/ui/button";
import {
  SortableList,
  SortableListGroup,
  SortableListHandle,
  SortableListItem,
  SortableListItemContent,
} from "@/components/ui/sortable-list";
import { formatDuration } from "@/utils/format-duration";
import { Check, Plus, Trash2, Upload } from "lucide-react";
import { useRef, useState, type DragEvent } from "react";
import type { PostFile } from "./create-posts-types";
import { POST_FILE_ACCEPT } from "./post-file-types";

type PostFilesPanelProps = {
  files: PostFile[];
  selectedFileId: string | null;
  onAddFiles: (files: FileList | File[]) => void;
  onSelectFile: (fileId: string) => void;
  onRemoveFile: (fileId: string) => void;
  onRemoveAll: () => void;
  onReorder: (orderedIds: string[]) => void;
};

function FileMedia({ file, className }: { file: PostFile; className?: string }) {
  return file.kind === "image" ? (
    <img src={file.previewUrl} alt="" className={className} />
  ) : (
    <video src={file.previewUrl} muted preload="metadata" className={className} />
  );
}

function describeFile(file: PostFile) {
  const size = file.width && file.height ? `${file.width} × ${file.height}` : null;
  const kind =
    file.duration !== null
      ? formatDuration(file.duration)
      : file.name.split(".").pop()?.toUpperCase();

  return [size, kind].filter(Boolean).join(" · ");
}

export function PostFilesPanel({
  files,
  selectedFileId,
  onAddFiles,
  onSelectFile,
  onRemoveFile,
  onRemoveAll,
  onReorder,
}: PostFilesPanelProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [isDragging, setIsDragging] = useState(false);

  function handleDrop(event: DragEvent<HTMLElement>) {
    event.preventDefault();
    setIsDragging(false);
    onAddFiles(event.dataTransfer.files);
  }

  function handleDragLeave(event: DragEvent<HTMLElement>) {
    if (!event.currentTarget.contains(event.relatedTarget as Node)) {
      setIsDragging(false);
    }
  }

  return (
    <section className="space-y-3">
      <input
        ref={inputRef}
        type="file"
        multiple
        accept={POST_FILE_ACCEPT}
        className="sr-only"
        onChange={(event) => {
          if (event.currentTarget.files) {
            onAddFiles(event.currentTarget.files);
          }
          event.currentTarget.value = "";
        }}
      />

      <header className="flex items-center justify-between">
        <h2 className="flex items-baseline gap-2 text-base font-semibold">
          Files in this post
          <span className="text-xs font-normal text-muted-foreground">
            {files.length}
          </span>
        </h2>
        {files.length > 0 && (
          <Button type="button" variant="ghost" size="sm" onClick={onRemoveAll}>
            Remove all
          </Button>
        )}
      </header>

      <button
        type="button"
        data-dragging={isDragging}
        onClick={() => inputRef.current?.click()}
        onDragEnter={(event) => {
          event.preventDefault();
          setIsDragging(true);
        }}
        onDragOver={(event) => {
          event.preventDefault();
          event.dataTransfer.dropEffect = "copy";
        }}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        className="flex w-full cursor-pointer items-center gap-3 rounded-xl border border-dashed bg-muted/20 p-4 text-left transition-colors hover:bg-muted/40 data-[dragging=true]:border-primary data-[dragging=true]:bg-primary/10"
      >
        <span className="flex size-10 shrink-0 items-center justify-center rounded-full border bg-background">
          <Upload className="size-4" />
        </span>
        <span>
          <span className="block text-sm font-medium">
            {isDragging ? "Drop to add files" : "Click to upload or drag and drop"}
          </span>
          <span className="block text-xs text-muted-foreground">
            MP4, JPG, PNG or WebP
          </span>
        </span>
      </button>

      {files.length > 0 && (
        <>
          <ul className="grid grid-cols-5 gap-2">
            <li>
              <button
                type="button"
                onClick={() => inputRef.current?.click()}
                className="flex aspect-square w-full cursor-pointer items-center justify-center rounded-xl border border-dashed text-muted-foreground transition-colors hover:bg-muted/40 hover:text-foreground"
              >
                <Plus className="size-4" />
                <span className="sr-only">Add files</span>
              </button>
            </li>
            {files.map((file) => (
              <li key={file.id}>
                <button
                  type="button"
                  data-selected={file.id === selectedFileId}
                  onClick={() => onSelectFile(file.id)}
                  className="relative block aspect-square w-full cursor-pointer overflow-hidden rounded-xl bg-muted outline-2 outline-transparent transition-[outline-color] data-[selected=true]:outline-foreground"
                >
                  <FileMedia file={file} className="size-full object-cover" />
                  {file.id === selectedFileId && (
                    <span className="absolute top-1 left-1 flex size-4.5 items-center justify-center rounded-full bg-foreground text-background">
                      <Check className="size-3" />
                    </span>
                  )}
                  {file.duration !== null && (
                    <span className="absolute right-1 bottom-1 rounded bg-black/70 px-1 text-[10px] font-medium text-white">
                      {formatDuration(file.duration)}
                    </span>
                  )}
                  <span className="sr-only">{file.name}</span>
                </button>
              </li>
            ))}
          </ul>

          <div className="space-y-2 pt-1">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-semibold">Order</h3>
              <span className="text-xs text-muted-foreground">Drag to reorder</span>
            </div>

            <SortableList
              items={files}
              onItemsChange={(ordered) => onReorder(ordered.map((file) => file.id))}
              getItemLabel={(file) => file.name}
              label="Files in this post"
              showUndo={false}
            >
              <SortableListGroup className="space-y-0 overflow-hidden rounded-xl border">
                {files.map((file) => (
                  <SortableListItem
                    key={file.id}
                    id={file.id}
                    className="gap-2 rounded-none border-0 border-b p-2 last:border-b-0"
                  >
                    <SortableListHandle className="size-6 [&_svg]:size-3.5" />
                    <FileMedia
                      file={file}
                      className="size-9 shrink-0 rounded-lg object-cover"
                    />
                    <SortableListItemContent>
                      <p className="truncate text-sm font-medium">{file.name}</p>
                      <p className="truncate text-xs text-muted-foreground">
                        {describeFile(file)}
                      </p>
                    </SortableListItemContent>
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon-sm"
                      className="text-muted-foreground"
                      onClick={() => onRemoveFile(file.id)}
                    >
                      <Trash2 />
                      <span className="sr-only">Remove {file.name}</span>
                    </Button>
                  </SortableListItem>
                ))}
              </SortableListGroup>
            </SortableList>
          </div>
        </>
      )}
    </section>
  );
}
