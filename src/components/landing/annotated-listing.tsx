const lines = [
  { quote: "יד שנייה, בעלות פרטית", note: "מי היה הבעלים הקודם? אולי ליסינג או השכרה." },
  { quote: "שמור מאוד, ללא תאונות", note: "זו הצהרה של המוכר. מבקשים בדיקה במכון." },
  { quote: "82,000 ק״מ", note: "אין תיעוד במודעה. מבקשים חשבוניות טיפולים." },
];

/** ויז'ואל ה-Hero: מודעה בדויה עם הערות של בודק. */
export function AnnotatedListing() {
  return (
    <figure className="rounded-xl border bg-card p-5 sm:p-7">
      <figcaption className="text-sm text-muted-foreground">
        ככה אנחנו קוראים מודעה (דוגמה בדויה)
      </figcaption>
      <p className="mt-3 border-b pb-4 text-xl font-bold">
        לומרה 4, 2019, <span className="whitespace-nowrap tabular-nums">74,900 ₪</span>
      </p>
      <ul className="mt-5 space-y-5">
        {lines.map((line) => (
          <li key={line.quote}>
            <p className="text-lg">
              <mark className="bg-cta/35 px-1 text-foreground">{line.quote}</mark>
            </p>
            <p className="mt-1.5 border-s-2 border-primary ps-3 font-medium text-primary">
              {line.note}
            </p>
          </li>
        ))}
      </ul>
    </figure>
  );
}
