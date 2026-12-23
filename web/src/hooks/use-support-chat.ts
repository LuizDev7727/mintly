import { useCallback, useEffect, useRef, useState } from "react";
import { toast } from "sonner";
import { simulateSupportAnswer } from "@/utils/simulate-support-answer";
import type {
  SupportChatAssistantMessage,
  SupportChatAttachment,
  SupportChatMessage,
  SupportChatReport,
} from "@/types/support-chat";

const MAX_SCREENSHOT_SIZE = 10 * 1024 * 1024;
const ACCEPTED_SCREENSHOT_TYPES = ["image/png", "image/jpeg"];
const ANSWER_DELAY_MS = 1400;
const REPORT_DELAY_MS = 1200;
const UPLOAD_STEP_MS = 120;

export type SupportChatDraftAttachment = SupportChatAttachment & {
  progress: number;
};

type ReportContext = Omit<SupportChatReport, "status" | "screenshotName">;

type UseSupportChatParams = {
  getReportContext: () => ReportContext;
};

function createId() {
  return crypto.randomUUID();
}

function createAssistantMessage(
  partial: Partial<SupportChatAssistantMessage>,
): SupportChatAssistantMessage {
  return {
    id: createId(),
    role: "assistant",
    text: "",
    steps: [],
    doc: null,
    report: null,
    feedback: null,
    ...partial,
  };
}

export function useSupportChat({ getReportContext }: UseSupportChatParams) {
  const [messages, setMessages] = useState<SupportChatMessage[]>([]);
  const [isAnswering, setIsAnswering] = useState(false);
  const [attachment, setAttachment] =
    useState<SupportChatDraftAttachment | null>(null);

  const timersRef = useRef<number[]>([]);
  const answerTimerRef = useRef<number | null>(null);

  const schedule = useCallback((callback: () => void, delay: number) => {
    const id = window.setTimeout(callback, delay);
    timersRef.current.push(id);
    return id;
  }, []);

  useEffect(() => {
    const timers = timersRef.current;
    return () => timers.forEach((id) => window.clearTimeout(id));
  }, []);

  const isUploading = attachment !== null && attachment.progress < 100;

  function attachFile(file: File) {
    if (!ACCEPTED_SCREENSHOT_TYPES.includes(file.type)) {
      toast.error("Only PNG or JPG screenshots are supported.");
      return;
    }

    if (file.size > MAX_SCREENSHOT_SIZE) {
      toast.error("The screenshot must be up to 10 MB.");
      return;
    }

    setAttachment({
      name: file.name,
      previewUrl: URL.createObjectURL(file),
      progress: 0,
    });

    // Upload simulado: o arquivo só é enviado junto com o report.
    const tick = (progress: number) => {
      setAttachment((current) =>
        current && current.name === file.name
          ? { ...current, progress }
          : current,
      );

      if (progress < 100) {
        schedule(() => tick(Math.min(100, progress + 19)), UPLOAD_STEP_MS);
      }
    };
    schedule(() => tick(19), UPLOAD_STEP_MS);
  }

  function removeAttachment() {
    setAttachment(null);
  }

  function answer(question: string, hasAttachment: boolean, screenshot: string | null) {
    setIsAnswering(true);

    answerTimerRef.current = schedule(() => {
      const result = simulateSupportAnswer({ question, hasAttachment });

      setMessages((current) => [
        ...current,
        createAssistantMessage({
          text: result.text,
          steps: result.steps,
          doc: result.doc,
          report: result.offersReport
            ? {
                ...getReportContext(),
                status: "pending",
                screenshotName: screenshot,
              }
            : null,
        }),
      ]);
      setIsAnswering(false);
      answerTimerRef.current = null;
    }, ANSWER_DELAY_MS);
  }

  function sendMessage(text: string) {
    const trimmed = text.trim();

    if ((!trimmed && !attachment) || isAnswering || isUploading) {
      return;
    }

    const userAttachment = attachment
      ? { name: attachment.name, previewUrl: attachment.previewUrl }
      : null;

    setMessages((current) => [
      ...current,
      {
        id: createId(),
        role: "user",
        text: trimmed,
        attachment: userAttachment,
      },
    ]);
    setAttachment(null);

    answer(trimmed, userAttachment !== null, userAttachment?.name ?? null);
  }

  function startReport() {
    if (isAnswering) {
      return;
    }

    setMessages((current) => [
      ...current,
      { id: createId(), role: "user", text: "Report a problem", attachment: null },
    ]);
    setIsAnswering(true);

    answerTimerRef.current = schedule(() => {
      setMessages((current) => [
        ...current,
        createAssistantMessage({
          text: "Sorry something is wrong. Tell me what happened, and add a screenshot of the error if you can. I'll check the docs first and send the team a report if it's a bug.",
        }),
      ]);
      setIsAnswering(false);
      answerTimerRef.current = null;
    }, ANSWER_DELAY_MS);
  }

  function stopAnswering() {
    if (answerTimerRef.current !== null) {
      window.clearTimeout(answerTimerRef.current);
      answerTimerRef.current = null;
    }
    setIsAnswering(false);
  }

  function regenerate(messageId: string) {
    if (isAnswering) {
      return;
    }

    const index = messages.findIndex((message) => message.id === messageId);
    const question = [...messages.slice(0, index)]
      .reverse()
      .find((message) => message.role === "user");

    if (!question || question.role !== "user") {
      return;
    }

    setMessages((current) => current.filter((message) => message.id !== messageId));
    answer(question.text, question.attachment !== null, question.attachment?.name ?? null);
  }

  function setFeedback(messageId: string, feedback: "up" | "down") {
    setMessages((current) =>
      current.map((message) =>
        message.id === messageId && message.role === "assistant"
          ? {
              ...message,
              feedback: message.feedback === feedback ? null : feedback,
            }
          : message,
      ),
    );
  }

  function updateReportStatus(
    messageId: string,
    status: SupportChatReport["status"],
  ) {
    setMessages((current) =>
      current.map((message) =>
        message.id === messageId &&
        message.role === "assistant" &&
        message.report
          ? { ...message, report: { ...message.report, status } }
          : message,
      ),
    );
  }

  function sendReport(messageId: string) {
    updateReportStatus(messageId, "sending");
    schedule(() => updateReportStatus(messageId, "sent"), REPORT_DELAY_MS);
  }

  function cancelReport(messageId: string) {
    updateReportStatus(messageId, "canceled");
  }

  return {
    messages,
    isAnswering,
    attachment,
    isUploading,
    attachFile,
    removeAttachment,
    sendMessage,
    startReport,
    stopAnswering,
    regenerate,
    setFeedback,
    sendReport,
    cancelReport,
  };
}
