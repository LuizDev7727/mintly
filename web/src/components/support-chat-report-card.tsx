import { Check, ImageIcon, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Spinner } from "@/components/ui/spinner";
import { SupportChatNotice } from "@/components/support-chat-notice";
import type { SupportChatReport } from "@/types/support-chat";

type SupportChatReportCardProps = {
  report: SupportChatReport;
  onSend: () => void;
  onCancel: () => void;
};

export function SupportChatReportCard({
  report,
  onSend,
  onCancel,
}: SupportChatReportCardProps) {
  const { status } = report;

  const rows = [
    { label: "Page", value: report.page },
    { label: "Account", value: report.account },
    { label: "Browser", value: report.browser },
  ];

  if (status === "sent") {
    return (
      <SupportChatNotice
        title="Report sent"
        description={
          report.screenshotName
            ? "The team has your details and the screenshot."
            : "The team has your details."
        }
      />
    );
  }

  if (status === "canceled") {
    return (
      <p className="px-1 text-xs text-muted-foreground">
        Okay, I won&apos;t send the report.
      </p>
    );
  }

  const isSending = status === "sending";

  return (
    <div className="flex flex-col gap-3">
      <div className="rounded-xl border bg-card p-3">
        <p className="mb-2 text-xs font-semibold">What I&apos;ll send</p>
        <dl className="grid grid-cols-[auto_1fr] gap-x-4 gap-y-1.5 text-xs">
          {rows.map(({ label, value }) => (
            <div key={label} className="contents">
              <dt className="text-muted-foreground">{label}</dt>
              <dd className="truncate">{value}</dd>
            </div>
          ))}
          {report.screenshotName && (
            <>
              <dt className="text-muted-foreground">Screenshot</dt>
              <dd className="flex min-w-0 items-center gap-1.5">
                <ImageIcon className="size-3.5 shrink-0 text-primary" />
                <span className="truncate">{report.screenshotName}</span>
              </dd>
            </>
          )}
        </dl>
      </div>

      <div className="flex items-center gap-2">
        <Button
          variant="ghost"
          className="flex-1 text-muted-foreground"
          disabled={isSending}
          onClick={onCancel}
        >
          <X />
          No, cancel
        </Button>
        <Button className="flex-[1.4]" disabled={isSending} onClick={onSend}>
          {isSending ? <Spinner /> : <Check />}
          {isSending ? "Sending" : "Send report"}
        </Button>
      </div>
    </div>
  );
}
