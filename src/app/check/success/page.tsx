import type { Metadata } from "next";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { checkRequestService } from "@/lib/check-request/service";

export const metadata: Metadata = {
  title: checkRequestService.isLive ? "הבקשה נשלחה" : "ההדגמה הושלמה",
  robots: { index: false },
};

const copy = checkRequestService.isLive
  ? {
      title: "קיבלנו את הבקשה",
      text: "נעבור על המודעה וניצור איתכם קשר בפרטים שהשארתם.",
    }
  : {
      title: "הטופס תקין, אבל הבקשה לא נשמרה",
      text: "זו גרסת הדגמה. הפרטים לא נשמרו ולא נשלחו לאף אחד, ולא נחזור אליכם. כשהשירות יופעל, כאן יופיע אישור קבלה.",
    };

export default function SuccessPage() {
  return (
    <main id="main" className="mx-auto w-full max-w-2xl px-4 py-16 sm:px-6 sm:py-24">
      <h1 className="text-3xl font-extrabold sm:text-4xl">{copy.title}</h1>
      <p className="mt-4 text-lg leading-relaxed text-muted-foreground">{copy.text}</p>
      <h2 className="mt-10 text-xl font-bold">בינתיים, לפני שמתקשרים למוכר</h2>
      <ul className="mt-3 list-disc space-y-2 ps-5">
        <li>שמרו צילום מסך של המודעה, למקרה שתימחק או תשתנה.</li>
        <li>אל תעבירו מקדמה לפני שראיתם את הרכב ואת המסמכים.</li>
        <li>ודאו שהמוכר מסכים לבדיקה במכון שאתם בוחרים.</li>
      </ul>
      <Button asChild variant="outline" size="xl" className="mt-10">
        <Link href="/">חזרה לעמוד הבית</Link>
      </Button>
    </main>
  );
}
