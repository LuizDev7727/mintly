import { X } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

type SupportChatHeaderProps = {
  onClose: () => void;
};

export function SupportChatHeader({ onClose }: SupportChatHeaderProps) {
  return (
    <header className="flex h-14 shrink-0 items-center justify-between px-4">
      <div className="flex items-center gap-2">
        <img src="/logo.svg" alt="" className="h-5 w-auto" />
        <span className="text-sm font-semibold">Mintly Support</span>
        <Badge variant="outline" className="h-4 px-1.5 text-[10px]">
          AI
        </Badge>
      </div>
      <Button variant="ghost" size="icon-sm" onClick={onClose}>
        <X />
        <span className="sr-only">Close support chat</span>
      </Button>
    </header>
  );
}
