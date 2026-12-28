"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

/** כפתור קבוע במובייל, שמופיע רק אחרי שכפתור ה-Hero יצא מהמסך. */
export function StickyMobileCta({ heroCtaId }: { heroCtaId: string }) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const heroCta = document.getElementById(heroCtaId);
    if (!heroCta) return;
    const observer = new IntersectionObserver(([entry]) =>
      setVisible(!entry.isIntersecting),
    );
    observer.observe(heroCta);
    return () => observer.disconnect();
  }, [heroCtaId]);

  return (
    <div
      className={cn(
        "sticky bottom-0 z-30 border-t bg-background p-3 md:hidden",
        !visible && "invisible",
      )}
    >
      <Button asChild variant="cta" size="xl" className="w-full">
        <Link href="/check">בדקו לי רכב</Link>
      </Button>
    </div>
  );
}
