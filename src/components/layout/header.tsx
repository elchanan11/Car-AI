import Link from "next/link";
import { Button } from "@/components/ui/button";
import { site } from "@/content/site";

const links = [
  { href: "/#how", label: "איך זה עובד" },
  { href: "/#sample", label: "דוגמה לדוח" },
  { href: "/#pricing", label: "מחירים" },
  { href: "/#faq", label: "שאלות" },
];

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b bg-background">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-6 px-4 sm:px-6">
        <Link href="/" dir="ltr" className="text-lg font-extrabold tracking-tight">
          {site.name}
        </Link>
        <nav aria-label="ראשי" className="hidden gap-7 md:flex">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-muted-foreground hover:text-foreground"
            >
              {link.label}
            </Link>
          ))}
        </nav>
        {/* במובייל ה-CTA נמצא ב-Hero ובסרגל התחתון */}
        <Link href="/#sample" className="py-2 font-medium text-primary md:hidden">
          דוגמה לדוח
        </Link>
        <Button asChild variant="outline" className="hidden h-10 px-4 md:inline-flex">
          <Link href="/check">בדקו לי רכב</Link>
        </Button>
      </div>
    </header>
  );
}
