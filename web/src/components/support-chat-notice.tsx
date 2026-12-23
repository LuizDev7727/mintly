import { CircleAlert, Info } from "lucide-react";
import { cn } from "@/lib/utils";

type SupportChatNoticeProps = {
  tone?: "default" | "error";
  title: string;
  description: string;
  action?: React.ReactNode;
  className?: string;
};

export function SupportChatNotice({
  tone = "default",
  title,
  description,
  action,
  className,
}: SupportChatNoticeProps) {
  const Icon = tone === "error" ? CircleAlert : Info;

  return (
    <div
      role="status"
      data-tone={tone}
      className={cn(
        "group flex items-center gap-3 rounded-xl border bg-card px-3 py-2.5 data-[tone=error]:border-destructive/40 data-[tone=error]:bg-destructive/5",
        className,
      )}
    >
      <Icon className="size-4 shrink-0 text-muted-foreground group-data-[tone=error]:text-destructive" />
      <div className="flex min-w-0 flex-1 flex-col">
        <p className="text-xs font-medium">{title}</p>
        <p className="text-xs text-muted-foreground">{description}</p>
      </div>
      {action}
    </div>
  );
}
