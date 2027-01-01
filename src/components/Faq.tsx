import { faqItems } from "@/lib/faqData";
import { FAQJsonLd } from "./JsonLd";

export default function Faq() {
  return (
    <div className="border-t-2 border-ink">
      {faqItems.map((f) => (
        <details key={f.question} name="faq" className="group border-b-2 border-ink">
          <summary className="flex min-h-[64px] cursor-pointer list-none items-center justify-between gap-6 py-4 text-lg font-bold [&::-webkit-details-marker]:hidden">
            {f.question}
            <svg viewBox="0 0 24 24" className="h-6 w-6 shrink-0 transition-transform duration-200 group-open:rotate-45" aria-hidden="true">
              <path d="M12 3v18M3 12h18" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" />
            </svg>
          </summary>
          <p className="max-w-[60ch] pb-6 pr-10">{f.answer}</p>
        </details>
      ))}
      <FAQJsonLd />
    </div>
  );
}
