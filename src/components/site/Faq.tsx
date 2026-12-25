/**
 * Question list in the site's existing .faq style, plus FAQPage structured
 * data so Google and AI assistants can read the answers directly.
 */
export default function Faq({
  items,
  kicker = "Questions employers ask",
  title,
  id = "faq",
}: {
  items: [string, string][];
  kicker?: string;
  title: React.ReactNode;
  id?: string;
}) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map(([q, a]) => ({
      "@type": "Question",
      name: q,
      acceptedAnswer: { "@type": "Answer", text: a },
    })),
  };
  return (
    <section className="sec faq-sec" id={id} aria-labelledby={`${id}-title`}>
      <div className="wrap">
        <div className="why-head" data-rv>
          <p className="kicker">{kicker}</p>
          <h2 id={`${id}-title`}>{title}</h2>
        </div>
        <div className="faq" data-rv>
          {items.map(([q, a]) => (
            <details key={q}>
              <summary>{q}</summary>
              <p>{a}</p>
            </details>
          ))}
        </div>
      </div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </section>
  );
}
