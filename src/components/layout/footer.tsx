import Link from "next/link";
import { site } from "@/content/site";

export function Footer() {
  return (
    <footer className="border-t">
      <div className="mx-auto grid max-w-6xl gap-6 px-4 py-10 text-sm text-muted-foreground sm:px-6 md:grid-cols-[1fr_auto]">
        <div>
          <p className="text-base font-extrabold text-foreground">
            <bdi>{site.name}</bdi>
          </p>
          <p className="mt-2 max-w-prose">
            הדוח הוא כלי עזר להחלטה. הוא לא מחליף בדיקה פיזית במכון בדיקה, ואינו
            ייעוץ משפטי או שמאות.
          </p>
        </div>
        <nav aria-label="מידע משפטי" className="flex gap-6 font-medium">
          <Link href="/terms" className="hover:text-foreground">
            תנאי שימוש
          </Link>
          <Link href="/privacy" className="hover:text-foreground">
            מדיניות פרטיות
          </Link>
        </nav>
      </div>
    </footer>
  );
}
