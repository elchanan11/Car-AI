type Section = { title: string; text: string };

export function LegalPage({ title, sections }: { title: string; sections: Section[] }) {
  return (
    <main id="main" className="mx-auto w-full max-w-2xl px-4 py-12 sm:px-6 sm:py-16">
      <h1 className="text-3xl font-extrabold">{title}</h1>
      <p className="mt-4 rounded-lg border border-status-check/40 bg-card p-4 font-medium text-status-check">
        טיוטה בלבד. הנוסח טרם נבדק על ידי עורך דין ואינו מחייב.
      </p>
      {sections.map((section) => (
        <section key={section.title} className="mt-8">
          <h2 className="text-xl font-bold">{section.title}</h2>
          <p className="mt-2 leading-relaxed text-muted-foreground">{section.text}</p>
        </section>
      ))}
    </main>
  );
}
