type SupportChatFormattedTextProps = {
  text: string;
};

// Suporta só **negrito**, que é o que as respostas usam.
export function SupportChatFormattedText({
  text,
}: SupportChatFormattedTextProps) {
  const parts = text.split(/(\*\*[^*]+\*\*)/g);

  return (
    <>
      {parts.map((part, index) =>
        part.startsWith("**") && part.endsWith("**") ? (
          <strong key={index} className="font-semibold text-foreground">
            {part.slice(2, -2)}
          </strong>
        ) : (
          <span key={index}>{part}</span>
        ),
      )}
    </>
  );
}
