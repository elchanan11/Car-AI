import { formatPrice } from "@/content/site";
import type { PriceEstimate } from "@/content/sample-report";

export function PriceRange({ price }: { price: PriceEstimate }) {
  const position = (value: number) =>
    `${((value - price.scaleMin) / (price.scaleMax - price.scaleMin)) * 100}%`;

  return (
    <div>
      <p className="text-sm text-muted-foreground">טווח מחיר משוער</p>
      <p className="text-2xl font-extrabold tabular-nums">
        <bdi dir="ltr">
          {price.low.toLocaleString("he-IL")}–{price.high.toLocaleString("he-IL")}
        </bdi>{" "}
        ₪
      </p>
      {/* ציר מספרי נקרא משמאל לימין גם בעברית */}
      <div aria-hidden dir="ltr" className="relative mt-4 h-2 rounded-full bg-muted">
        <div
          className="absolute inset-y-0 rounded-full bg-primary"
          style={{
            left: position(price.low),
            width: `calc(${position(price.high)} - ${position(price.low)})`,
          }}
        />
        <div
          className="absolute -inset-y-1.5 w-0.5 bg-status-risk"
          style={{ left: position(price.asking) }}
        />
      </div>
      <p className="mt-3 text-sm">
        <span aria-hidden className="me-2 inline-block h-3 w-0.5 bg-status-risk align-middle" />
        המחיר במודעה: <strong className="tabular-nums">{formatPrice(price.asking)}</strong>
      </p>
      <p className="mt-2 text-sm text-muted-foreground">
        רמת ביטחון: {price.confidence}. מבוסס על {price.basis}
      </p>
    </div>
  );
}
