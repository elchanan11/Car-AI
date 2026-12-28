import { FileTextIcon, ScaleIcon, ShieldCheckIcon, type LucideIcon } from "lucide-react";
import type { Report } from "@/content/sample-report";
import { PriceRange } from "./price-range";
import { StatusLabel } from "./status-label";

function SourceSection({
  icon: Icon,
  title,
  note,
  children,
}: {
  icon: LucideIcon;
  title: string;
  note: string;
  children: React.ReactNode;
}) {
  return (
    <section className="border-t px-5 py-7 sm:px-8">
      <div className="flex items-start gap-3">
        <Icon aria-hidden className="mt-0.5 size-6 shrink-0 text-primary" />
        <div>
          <h4 className="text-lg font-bold">{title}</h4>
          <p className="text-sm text-muted-foreground">{note}</p>
        </div>
      </div>
      <div className="mt-5">{children}</div>
    </section>
  );
}

export function ReportPreview({ report }: { report: Report }) {
  return (
    <article
      aria-label="דוח לדוגמה, כל הנתונים בדויים"
      className="overflow-hidden rounded-xl bg-card text-card-foreground"
    >
      <p className="bg-cta px-5 py-2.5 text-center text-sm font-bold text-graphite">
        דוגמה להמחשה בלבד. הרכב, המספרים והממצאים בדויים.
      </p>

      <header className="flex flex-wrap items-end justify-between gap-x-8 gap-y-3 px-5 pt-7 pb-6 sm:px-8">
        <div>
          <p className="text-sm text-muted-foreground">דוח בדיקת מודעה, {report.id}</p>
          <h3 className="mt-1 text-3xl font-extrabold">{report.vehicle}</h3>
          <p className="mt-1 text-muted-foreground">{report.trim}</p>
        </div>
      </header>

      <div className="mx-5 mb-7 rounded-lg bg-accent p-5 sm:mx-8">
        <p className="text-sm font-medium text-primary">המסקנה שלנו (הערכה)</p>
        <p className="mt-1 text-xl font-bold">{report.conclusion.title}</p>
        <p className="mt-2 leading-relaxed">{report.conclusion.text}</p>
        <p className="mt-2 text-sm text-muted-foreground">
          על סמך: {report.conclusion.basis}
        </p>
      </div>

      <SourceSection
        icon={FileTextIcon}
        title="נתונים מהמודעה"
        note="כפי שכתב המוכר. לא אומתו."
      >
        <dl className="grid grid-cols-2 gap-x-6 gap-y-4 sm:grid-cols-3">
          {report.listing.map((fact) => (
            <div key={fact.label}>
              <dt className="text-sm text-muted-foreground">{fact.label}</dt>
              <dd className="font-semibold tabular-nums">{fact.value}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-5 text-sm">
          <strong>לא מופיע במודעה:</strong> {report.missingFromListing.join(", ")}
        </p>
      </SourceSection>

      <SourceSection
        icon={ShieldCheckIcon}
        title="אומת במקור חיצוני"
        note="לכל נתון מצורפים המקור ותאריך הבדיקה."
      >
        <ul className="divide-y">
          {report.verified.map((fact) => (
            <li
              key={fact.label}
              className="grid grid-cols-[1fr_auto] items-start gap-x-4 gap-y-1 py-3.5 first:pt-0 last:pb-0"
            >
              <p>
                {fact.label}: <strong className="tabular-nums">{fact.value}</strong>
                <span className="block text-sm">{fact.note}</span>
              </p>
              <StatusLabel status={fact.status} />
              <p className="col-span-2 text-sm text-muted-foreground">
                מקור: {fact.source}, <bdi className="tabular-nums">{fact.checkedAt}</bdi>
              </p>
            </li>
          ))}
        </ul>
      </SourceSection>

      <SourceSection
        icon={ScaleIcon}
        title="הערכות ומסקנות"
        note="הפרשנות שלנו, לא עובדות. לכל הערכה מצורף הבסיס שלה."
      >
        <div className="grid gap-8 md:grid-cols-[2fr_3fr]">
          <PriceRange price={report.price} />
          <ul className="space-y-5">
            {report.assessments.map((item) => (
              <li key={item.title}>
                <div className="flex items-start justify-between gap-4">
                  <p className="font-bold">{item.title}</p>
                  <StatusLabel status={item.status} />
                </div>
                <p className="mt-1 leading-relaxed">{item.text}</p>
                <p className="mt-1 text-sm text-muted-foreground">על סמך: {item.basis}</p>
              </li>
            ))}
          </ul>
        </div>
      </SourceSection>

      <div className="grid gap-8 border-t bg-muted px-5 py-7 sm:px-8 md:grid-cols-[3fr_2fr]">
        <section>
          <h4 className="font-bold">מה לשאול את המוכר</h4>
          <ol className="mt-3 list-decimal space-y-2 ps-5">
            {report.questions.map((question) => (
              <li key={question}>{question}</li>
            ))}
          </ol>
        </section>
        <section>
          <h4 className="font-bold">מה לא נבדק</h4>
          <ul className="mt-3 list-disc space-y-2 ps-5">
            {report.notChecked.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </section>
      </div>
    </article>
  );
}
