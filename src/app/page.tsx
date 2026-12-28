import Link from "next/link";
import { AnnotatedListing } from "@/components/landing/annotated-listing";
import { StickyMobileCta } from "@/components/landing/sticky-mobile-cta";
import { ReportPreview } from "@/components/report/report-preview";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { faq, reportContents, steps } from "@/content/landing";
import { sampleReport } from "@/content/sample-report";
import { formatPrice, packages } from "@/content/site";

const HERO_CTA_ID = "hero-cta";
const container = "mx-auto max-w-6xl px-4 sm:px-6";
const heading = "text-3xl font-extrabold sm:text-4xl";

export default function Home() {
  return (
    <main id="main">
      <section
        className={`${container} grid items-center gap-10 py-12 sm:py-16 lg:grid-cols-[1.1fr_1fr] lg:gap-16 lg:py-24`}
      >
        <div>
          <h1 className="text-4xl leading-tight font-extrabold tracking-tight sm:text-5xl lg:text-6xl">
            לפני שקונים רכב, בודקים את המודעה
          </h1>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted-foreground">
            שלחו לנו מודעה של רכב יד שנייה וקבלו דוח ברור בעברית: מה נראה טוב, מה
            דורש בירור ומה לשאול את המוכר.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
            <Button
              asChild
              id={HERO_CTA_ID}
              variant="cta"
              size="xl"
              className="w-full sm:w-auto sm:px-10"
            >
              <Link href="/check">בדקו לי רכב</Link>
            </Button>
            <Link href="#sample" className="font-medium text-primary underline underline-offset-4">
              לראות דוח לדוגמה
            </Link>
          </div>
          <p className="mt-5 text-sm text-muted-foreground">
            {formatPrice(packages[0].price)} לבדיקה. לא מחליף בדיקה במכון.
          </p>
        </div>
        <AnnotatedListing />
      </section>

      <section id="how" className="border-t bg-card py-16 sm:py-20">
        <div className={container}>
          <h2 className={heading}>איך זה עובד</h2>
          <ol className="mt-10 grid gap-8 md:grid-cols-3 md:gap-10">
            {steps.map((step, index) => (
              <li key={step.title} className="border-t-2 border-primary pt-4">
                <h3 className="text-xl font-bold">
                  {index + 1}. {step.title}
                </h3>
                <p className="mt-2 leading-relaxed text-muted-foreground">{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section id="report" className="py-16 sm:py-20">
        <div className={`${container} grid gap-10 lg:grid-cols-[1fr_2fr]`}>
          <div>
            <h2 className={heading}>מה יש בדוח</h2>
            <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
              תמיד רואים מה כתב המוכר, מה אומת ומה הערכה שלנו.
            </p>
          </div>
          <dl className="grid gap-x-10 sm:grid-cols-2">
            {reportContents.map((item) => (
              <div key={item.title} className="border-t py-5">
                <dt className="text-lg font-bold">{item.title}</dt>
                <dd className="mt-1 leading-relaxed text-muted-foreground">{item.text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section id="sample" className="bg-graphite py-16 sm:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6">
          <h2 className={`${heading} text-white`}>כך נראה דוח</h2>
          <p className="mt-4 mb-8 text-lg text-white/80">
            שלוש קבוצות נפרדות, כדי שלא תתבלבלו בין הצהרה, עובדה והערכה.
          </p>
          <ReportPreview report={sampleReport} />
        </div>
      </section>

      <section id="pricing" className="py-16 sm:py-20">
        <div className={container}>
          <h2 className={heading}>מחירים</h2>
          <p className="mt-4 text-lg text-muted-foreground">
            תשלום חד־פעמי, בלי מנוי. בשלב הזה לא מתבצע חיוב באתר.
          </p>
          <div className="mt-10 grid max-w-3xl gap-5 sm:grid-cols-2">
            {packages.map((item) => (
              <div key={item.id} className="flex flex-col rounded-xl border bg-card p-6">
                <h3 className="text-xl font-bold">{item.name}</h3>
                <p className="mt-3 text-5xl font-extrabold tabular-nums">
                  {formatPrice(item.price)}
                </p>
                <p className="mt-4 font-semibold">{item.summary}</p>
                <p className="mt-1 mb-6 text-muted-foreground">{item.fit}</p>
                <Button asChild variant="cta" size="xl" className="mt-auto">
                  <Link href={`/check?package=${item.id}`}>לבחור {item.name}</Link>
                </Button>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="faq" className="border-t bg-card py-16 sm:py-20">
        <div className={`${container} grid gap-8 lg:grid-cols-[1fr_2fr]`}>
          <h2 className={heading}>שאלות נפוצות</h2>
          <Accordion type="single" collapsible>
            {faq.map((item) => (
              <AccordionItem key={item.q} value={item.q}>
                <AccordionTrigger>{item.q}</AccordionTrigger>
                <AccordionContent className="max-w-prose leading-relaxed text-muted-foreground">
                  {item.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      <StickyMobileCta heroCtaId={HERO_CTA_ID} />
    </main>
  );
}
