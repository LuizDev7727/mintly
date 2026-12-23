import { useState } from "react";
import { BookOpen, Check, Copy, Eye, RefreshCw, ThumbsDown, ThumbsUp } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { SupportChatFormattedText } from "@/components/support-chat-formatted-text";
import { SupportChatReportCard } from "@/components/support-chat-report-card";
import type {
  SupportChatAssistantMessage,
  SupportChatUserMessage,
} from "@/types/support-chat";

export function SupportChatUserBubble({
  message,
}: {
  message: SupportChatUserMessage;
}) {
  return (
    <div className="ml-auto flex max-w-[85%] flex-col gap-2 rounded-2xl bg-muted px-3.5 py-2.5 text-sm">
      {message.text && <p className="whitespace-pre-wrap">{message.text}</p>}
      {message.attachment && (
        <div className="flex w-fit max-w-full items-center gap-2 rounded-lg border bg-background/60 py-1 pr-2.5 pl-1">
          <img
            src={message.attachment.previewUrl}
            alt=""
            className="size-5 rounded object-cover"
          />
          <span className="truncate text-xs">{message.attachment.name}</span>
        </div>
      )}
    </div>
  );
}

type SupportChatAssistantBubbleProps = {
  message: SupportChatAssistantMessage;
  isLast: boolean;
  isBusy: boolean;
  onRegenerate: () => void;
  onFeedback: (feedback: "up" | "down") => void;
  onSendReport: () => void;
  onCancelReport: () => void;
};

export function SupportChatAssistantBubble({
  message,
  isLast,
  isBusy,
  onRegenerate,
  onFeedback,
  onSendReport,
  onCancelReport,
}: SupportChatAssistantBubbleProps) {
  const [isCopied, setIsCopied] = useState(false);

  const hasActions = message.report === null && message.text !== "";

  function handleCopy() {
    const content = [message.text, ...message.steps.map((step, index) => `${index + 1}. ${step}`)]
      .join("\n")
      .replaceAll("**", "");

    navigator.clipboard.writeText(content);
    setIsCopied(true);
    toast("Answer copied.");
    setTimeout(() => setIsCopied(false), 1500);
  }

  return (
    <div className="flex max-w-[92%] flex-col gap-2">
      {message.doc && (
        <div className="flex items-center gap-2 text-xs text-muted-foreground">
          <Eye className="size-3.5" />
          Read
          <span className="rounded-md bg-muted px-2 py-0.5 text-foreground">
            Docs · {message.doc.title}
          </span>
        </div>
      )}

      <div className="flex flex-col gap-2 rounded-2xl border bg-card px-3.5 py-3 text-sm text-muted-foreground">
        <p className="text-foreground">
          <SupportChatFormattedText text={message.text} />
        </p>

        {message.steps.length > 0 && (
          <ol className="ml-4 flex list-decimal flex-col gap-1 text-foreground">
            {message.steps.map((step) => (
              <li key={step}>
                <SupportChatFormattedText text={step} />
              </li>
            ))}
          </ol>
        )}

        {message.doc && (
          <p className="flex items-center gap-1.5 text-foreground underline underline-offset-4">
            <BookOpen className="size-3.5 no-underline" />
            {message.doc.title}
          </p>
        )}
      </div>

      {message.report && (
        <SupportChatReportCard
          report={message.report}
          onSend={onSendReport}
          onCancel={onCancelReport}
        />
      )}

      {hasActions && (
        <div className="-mt-1 ml-2 flex w-fit items-center rounded-lg border bg-card p-0.5">
          <Button variant="ghost" size="icon-xs" onClick={handleCopy}>
            {isCopied ? <Check /> : <Copy />}
            <span className="sr-only">Copy answer</span>
          </Button>
          {isLast && (
            <Button
              variant="ghost"
              size="icon-xs"
              disabled={isBusy}
              onClick={onRegenerate}
            >
              <RefreshCw />
              <span className="sr-only">Regenerate answer</span>
            </Button>
          )}
          <Button
            variant="ghost"
            size="icon-xs"
            data-active={message.feedback === "up"}
            className="data-[active=true]:text-primary"
            onClick={() => onFeedback("up")}
          >
            <ThumbsUp />
            <span className="sr-only">Good answer</span>
          </Button>
          <Button
            variant="ghost"
            size="icon-xs"
            data-active={message.feedback === "down"}
            className="data-[active=true]:text-destructive"
            onClick={() => onFeedback("down")}
          >
            <ThumbsDown />
            <span className="sr-only">Bad answer</span>
          </Button>
        </div>
      )}
    </div>
  );
}

export function SupportChatReading() {
  return (
    <div
      role="status"
      className="flex items-center gap-2 px-1 text-sm text-muted-foreground"
    >
      <span className="size-4 animate-spin rounded-full border-2 border-muted-foreground/30 border-t-muted-foreground" />
      Reading
    </div>
  );
}

