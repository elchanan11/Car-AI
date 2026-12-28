import type { Metadata } from "next";
import { Heebo } from "next/font/google";
import { DirectionProvider } from "@/components/layout/direction-provider";
import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";
import { site } from "@/content/site";
import { checkRequestService } from "@/lib/check-request/service";
import "./globals.css";

const heebo = Heebo({ variable: "--font-sans", subsets: ["hebrew", "latin"] });

const title = `${site.name} | בדיקת מודעות רכב יד שנייה`;

export const metadata: Metadata = {
  title: { default: title, template: `%s | ${site.name}` },
  description: site.description,
  openGraph: {
    title,
    description: site.description,
    locale: "he_IL",
    type: "website",
  },
  robots: { index: checkRequestService.isLive, follow: checkRequestService.isLive },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="he" dir="rtl" className={`${heebo.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col">
        <a
          href="#main"
          className="sr-only z-50 rounded-lg bg-card p-3 focus:not-sr-only focus:fixed focus:start-2 focus:top-2"
        >
          דילוג לתוכן
        </a>
        {!checkRequestService.isLive && (
          <p className="bg-graphite px-4 py-2 text-center text-sm font-medium text-white">
            גרסת הדגמה. השירות עדיין לא פעיל: פניות לא נשמרות ואין חיוב.
          </p>
        )}
        <DirectionProvider>
          <Header />
          <div className="flex-1">{children}</div>
          <Footer />
        </DirectionProvider>
      </body>
    </html>
  );
}
