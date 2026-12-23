import { CreditCard, Flag, Plug, TriangleAlert, UserPlus } from "lucide-react";
import { Button } from "@/components/ui/button";

const SUGGESTIONS = [
  { label: "Connect YouTube", icon: Plug },
  { label: "Why did my clip fail?", icon: TriangleAlert },
  { label: "Usage & billing", icon: CreditCard },
  { label: "Invite a teammate", icon: UserPlus },
] as const;

type SupportChatWelcomeProps = {
  firstName: string | null;
  onAsk: (question: string) => void;
  onReport: () => void;
};

export function SupportChatWelcome({
  firstName,
  onAsk,
  onReport,
}: SupportChatWelcomeProps) {
  return (
    <div className="flex flex-1 flex-col items-center justify-center gap-6 px-6 text-center">
      <div className="flex size-14 items-center justify-center rounded-2xl border bg-card">
        <img src="/logo.svg" alt="" className="h-6 w-auto" />
      </div>

      <div className="flex flex-col items-center gap-1">
        <p className="text-lg text-muted-foreground">
          {firstName ? `Hi ${firstName},` : "Hi,"}
        </p>
        <h2 className="text-xl font-semibold">How can I help?</h2>
        <p className="mt-1 max-w-72 text-sm text-muted-foreground">
          Ask how something works and I&apos;ll answer from the Mintly docs. If
          something is broken, I can send a report to the team.
        </p>
      </div>

      <div className="flex flex-wrap items-center justify-center gap-2">
        {SUGGESTIONS.map(({ label, icon: Icon }) => (
          <Button
            key={label}
            variant="ghost"
            size="sm"
            className="text-muted-foreground hover:text-foreground"
            onClick={() => onAsk(label)}
          >
            <Icon />
            {label}
          </Button>
        ))}
        <Button
          variant="ghost"
          size="sm"
          className="text-muted-foreground hover:text-foreground"
          onClick={onReport}
        >
          <Flag />
          Report a problem
        </Button>
      </div>
    </div>
  );
}
