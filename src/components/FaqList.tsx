export function FaqList({ faqs }: { faqs: { question: string; answer: string }[] }) {
  return (
    <div className="divide-y divide-line/20 border-y border-line/20">
      {faqs.map((faq) => (
        <details key={faq.question} className="group py-4">
          <summary className="cursor-pointer list-none font-display text-xl text-ink marker:content-none">
            <span className="flex items-start justify-between gap-4">
              {faq.question}
              <span className="text-amber group-open:hidden">+</span>
              <span className="hidden text-amber group-open:inline">−</span>
            </span>
          </summary>
          <p className="mt-3 max-w-3xl text-base leading-7 text-ink/80">{faq.answer}</p>
        </details>
      ))}
    </div>
  );
}
