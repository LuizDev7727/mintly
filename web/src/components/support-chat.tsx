import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { useQuery } from "@tanstack/react-query";
import { useLocation } from "@tanstack/react-router";
import { useReducedMotion } from "framer-motion";
import { Sheet, SheetContent, SheetTitle } from "@/components/ui/sheet";
import { SupportChatAssistantBubble, SupportChatReading, SupportChatUserBubble } from "@/components/support-chat-message";
import { SupportChatComposer } from "@/components/support-chat-composer";
import { SupportChatHeader } from "@/components/support-chat-header";
import { SupportChatNotice } from "@/components/support-chat-notice";
import { SupportChatWelcome } from "@/components/support-chat-welcome";
import { useIsMobile } from "@/hooks/use-mobile";
import { useSupportChat } from "@/hooks/use-support-chat";
import { getActiveOrganizationHttp } from "@/http/organization/get-active-organization.http";
import { authClient } from "@/lib/auth";
import { describeBrowser } from "@/utils/describe-browser";

function subscribeToOnlineStatus(onChange: () => void) {
  window.addEventListener("online", onChange);
  window.addEventListener("offline", onChange);

  return () => {
    window.removeEventListener("online", onChange);
    window.removeEventListener("offline", onChange);
  };
}

function useIsOnline() {
  return useSyncExternalStore(
    subscribeToOnlineStatus,
    () => navigator.onLine,
    () => true,
  );
}

type SupportChatProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
};

export function SupportChat({ open, onOpenChange }: SupportChatProps) {
  const reduce = useReducedMotion();
  const isMobile = useIsMobile();
  const isOnline = useIsOnline();
  const pathname = useLocation({ select: (location) => location.pathname });

  const { data: session } = authClient.useSession();
  const { data: organizationData } = useQuery({
    queryKey: ["active-organization"],
    queryFn: getActiveOrganizationHttp,
  });

  const [isDraggingFile, setIsDraggingFile] = useState(false);
  const dragDepthRef = useRef(0);
  const endOfMessagesRef = useRef<HTMLDivElement>(null);

  const userName = session?.user.name ?? null;
  const firstName = userName?.split(" ")[0] ?? null;
  const organizationName = organizationData?.organization.name;

  const chat = useSupportChat({
    getReportContext: () => ({
      page: pathname,
      account: [userName, organizationName].filter(Boolean).join(" · "),
      browser: describeBrowser(navigator.userAgent),
    }),
  });

  const { messages, isAnswering } = chat;
  const isWelcome = messages.length === 0 && !isAnswering;

  useEffect(() => {
    endOfMessagesRef.current?.scrollIntoView({
      behavior: reduce ? "auto" : "smooth",
      block: "end",
    });
  }, [messages, isAnswering, reduce]);

  function handleDragEnter(event: React.DragEvent) {
    if (!event.dataTransfer.types.includes("Files")) {
      return;
    }

    dragDepthRef.current += 1;
    setIsDraggingFile(true);
  }

  function handleDragLeave() {
    dragDepthRef.current = Math.max(0, dragDepthRef.current - 1);

    if (dragDepthRef.current === 0) {
      setIsDraggingFile(false);
    }
  }

  function handleDropFile(file: File) {
    dragDepthRef.current = 0;
    setIsDraggingFile(false);
    chat.attachFile(file);
  }

  const content = (
    <div
      onDragEnter={handleDragEnter}
      onDragLeave={handleDragLeave}
      onDragOver={(event) => event.preventDefault()}
      onDrop={(event) => {
        event.preventDefault();
        dragDepthRef.current = 0;
        setIsDraggingFile(false);
      }}
      className="flex h-full min-h-0 flex-col"
    >
      <SupportChatHeader onClose={() => onOpenChange(false)} />

      {isWelcome ? (
        <SupportChatWelcome
          firstName={firstName}
          onAsk={(question) => {
            chat.sendMessage(question);
          }}
          onReport={chat.startReport}
        />
      ) : (
        <div className="flex-1 overflow-y-auto">
          <div className="flex min-h-full flex-col justify-end gap-3 px-4 pb-3">
            {messages.map((message, index) =>
              message.role === "user" ? (
                <SupportChatUserBubble key={message.id} message={message} />
              ) : (
                <SupportChatAssistantBubble
                  key={message.id}
                  message={message}
                  isLast={index === messages.length - 1}
                  isBusy={isAnswering}
                  onRegenerate={() => chat.regenerate(message.id)}
                  onFeedback={(feedback) =>
                    chat.setFeedback(message.id, feedback)
                  }
                  onSendReport={() => chat.sendReport(message.id)}
                  onCancelReport={() => chat.cancelReport(message.id)}
                />
              ),
            )}
            {isAnswering && <SupportChatReading />}
            <div ref={endOfMessagesRef} />
          </div>
        </div>
      )}

      <div className="flex shrink-0 flex-col gap-2 px-4 pb-3">
        {!isOnline && (
          <SupportChatNotice
            title="You're offline"
            description="You can send messages again once you're back online."
          />
        )}
        <SupportChatComposer
          attachment={chat.attachment}
          isAnswering={isAnswering}
          isUploading={chat.isUploading}
          isDisabled={!isOnline}
          isDraggingFile={isDraggingFile}
          onSend={chat.sendMessage}
          onStop={chat.stopAnswering}
          onAttach={chat.attachFile}
          onRemoveAttachment={chat.removeAttachment}
          onDropFile={handleDropFile}
        />
        <p className="text-center text-xs text-muted-foreground">
          AI can make mistakes. Check the docs for anything important.
        </p>
      </div>
    </div>
  );

  return (
    <>
      {isMobile ? (
        <Sheet open={open} onOpenChange={onOpenChange}>
          <SheetContent
            side="right"
            showCloseButton={false}
            className="w-full gap-0 p-0 sm:max-w-none"
          >
            <SheetTitle className="sr-only">Mintly Support</SheetTitle>
            {content}
          </SheetContent>
        </Sheet>
      ) : (
        <aside
          data-open={open}
          inert={!open}
          className="sticky top-0 h-svh w-0 shrink-0 overflow-hidden transition-[width] duration-200 ease-linear data-[open=true]:w-110"
        >
          {/* largura fixa por dentro, para o conteúdo não reflowar durante a animação */}
          <div className="h-full w-110 py-4 pr-4 pl-1">
            <div className="h-full overflow-hidden rounded-2xl border bg-background shadow-lg">
              {content}
            </div>
          </div>
        </aside>
      )}
    </>
  );
}
