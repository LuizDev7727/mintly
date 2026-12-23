export type SupportChatDoc = {
  title: string;
};

export type SupportChatReportStatus =
  | "pending"
  | "sending"
  | "sent"
  | "canceled";

export type SupportChatReport = {
  status: SupportChatReportStatus;
  page: string;
  account: string;
  browser: string;
  screenshotName: string | null;
};

export type SupportChatAttachment = {
  name: string;
  previewUrl: string;
};

export type SupportChatUserMessage = {
  id: string;
  role: "user";
  text: string;
  attachment: SupportChatAttachment | null;
};

export type SupportChatAssistantMessage = {
  id: string;
  role: "assistant";
  text: string;
  steps: string[];
  doc: SupportChatDoc | null;
  report: SupportChatReport | null;
  feedback: "up" | "down" | null;
};

export type SupportChatMessage =
  | SupportChatUserMessage
  | SupportChatAssistantMessage;
