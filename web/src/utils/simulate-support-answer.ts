import type { SupportChatDoc } from "@/types/support-chat";

type SimulateSupportAnswerParams = {
  question: string;
  hasAttachment: boolean;
};

export type SimulatedSupportAnswer = {
  text: string;
  steps: string[];
  doc: SupportChatDoc | null;
  // true quando a resposta deve vir acompanhada do resumo do report
  offersReport: boolean;
};

// Respostas simuladas enquanto a API de suporte não existe: casa palavras-chave
// da pergunta com textos fixos. Quando houver backend, o hook troca esta função
// por uma chamada http.
export function simulateSupportAnswer({
  question,
  hasAttachment,
}: SimulateSupportAnswerParams): SimulatedSupportAnswer {
  const normalized = question.toLowerCase();

  if (/youtube|connect/.test(normalized)) {
    return {
      text: "Open **Integrations** in your channel sidebar and choose **Connect** on the YouTube card.",
      steps: [
        "Pick the Google account that owns the channel.",
        "Allow Mintly to upload videos for you.",
        "You land back in Mintly with the card marked **Connected**.",
      ],
      doc: { title: "Connect YouTube" },
      offersReport: false,
    };
  }

  if (/billing|usage|invoice|plan|cost|pay/.test(normalized)) {
    return {
      text: "Mintly bills by usage, and each organization is its own customer. Open **Usage & Billing** in the organization sidebar.",
      steps: [
        "See what you used in the last 30 days and what it cost.",
        "Add or update the payment method on the same page.",
        "Download past invoices from the invoices list.",
      ],
      doc: { title: "Usage & billing" },
      offersReport: false,
    };
  }

  if (/invite|teammate|member/.test(normalized)) {
    return {
      text: "Invites live in **Members** in the organization sidebar.",
      steps: [
        "Click **Invite member** and enter their email.",
        "They get a notification and accept it from the bell in their sidebar.",
        "Once they accept, they show up in the members list.",
      ],
      doc: { title: "Invite a teammate" },
      offersReport: false,
    };
  }

  if (/fail|error|bug|broken|crash|stuck|export/.test(normalized)) {
    if (!hasAttachment) {
      return {
        text: "Can you show me what you see? Add a screenshot of the error and I'll take a look.",
        steps: [],
        doc: null,
        offersReport: false,
      };
    }

    return {
      text: "That looks like a bug, not a setting. I can send the team a report with these details. Send it?",
      steps: [],
      doc: null,
      offersReport: true,
    };
  }

  return {
    text: "I couldn't find that in the docs, so I won't guess. I can send the team a report instead.",
    steps: [],
    doc: null,
    offersReport: false,
  };
}
