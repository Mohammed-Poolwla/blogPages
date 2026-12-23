import { ChevronDown } from "lucide-react";

export type FaqItem = { question: string; answer: string };

function HighlightPriceText({ text }: { text: string }) {
  const parts = text.split(/((?:starting from|start from|from)\s+\$399(?:\s*USD)?|\$399(?:\s*USD)?)/gi);
  return (
    <>
      {parts.map((part, index) =>
        /\$399/i.test(part) ? (
          <span key={`price-${index}`} className="price-highlight">
            {part}
          </span>
        ) : (
          <span key={`text-${index}`}>{part}</span>
        )
      )}
    </>
  );
}

/** Native disclosure, so every answer is in the page for search engines and AI tools. */
export default function FaqAccordion({ items }: { items: FaqItem[] }) {
  return (
    <div className="border-b-2 border-ink">
      {items.map((item, index) => (
        <details key={item.question} open={index === 0} className="group border-t-2 border-ink">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 [&::-webkit-details-marker]:hidden">
            <h3 className="text-lg font-bold">{item.question}</h3>
            <ChevronDown className="h-5 w-5 shrink-0 text-ink transition-transform duration-200 group-open:rotate-180" aria-hidden />
          </summary>
          <p className="max-w-[65ch] pb-6 text-body">
            <HighlightPriceText text={item.answer} />
          </p>
        </details>
      ))}
    </div>
  );
}

export const faqSchema = (items: FaqItem[]) => ({
  "@type": "FAQPage",
  mainEntity: items.map((item) => ({
    "@type": "Question",
    name: item.question,
    acceptedAnswer: { "@type": "Answer", text: item.answer },
  })),
});
