/**
 * מודל הדוח. לכל פרט יש מקור ידוע, והטיפוסים אוכפים זאת:
 * נתון מאומת חייב source, והערכה חייבת basis.
 */
export type Status = "ok" | "check" | "risk";

export type ListingFact = { label: string; value: string };

export type VerifiedFact = {
  label: string;
  value: string;
  status: Status;
  note: string;
  source: string;
  checkedAt: string;
};

export type Assessment = {
  title: string;
  text: string;
  status: Status;
  basis: string;
};

export type PriceEstimate = {
  low: number;
  high: number;
  asking: number;
  scaleMin: number;
  scaleMax: number;
  basis: string;
  confidence: "נמוכה" | "בינונית" | "גבוהה";
};

export type Report = {
  id: string;
  vehicle: string;
  trim: string;
  conclusion: { title: string; text: string; basis: string };
  listing: ListingFact[];
  missingFromListing: string[];
  verified: VerifiedFact[];
  price: PriceEstimate;
  assessments: Assessment[];
  questions: string[];
  notChecked: string[];
};

/** כל הנתונים כאן בדויים, כולל היצרן והדגם. */
export const sampleReport: Report = {
  id: "דוגמה 001",
  vehicle: "לומרה 4",
  trim: "סדאן 1.6 אוטומט, 2019",
  conclusion: {
    title: "אפשר להתקדם, אחרי שמבררים את הבעלות",
    text: "מספר הבעלים במודעה לא תואם את הרישום, והמחיר המבוקש מעט מעל הטווח שהערכנו.",
    basis: "שקלול של נתוני המודעה, הנתונים שאומתו והערכת המחיר",
  },
  listing: [
    { label: "מחיר מבוקש", value: "74,900 ₪" },
    { label: "קילומטראז'", value: "82,000 ק״מ" },
    { label: "יד", value: "שנייה" },
    { label: "בעלות נוכחית", value: "פרטית" },
    { label: "טסט", value: "עוד 8 חודשים" },
    { label: "מצב לפי המוכר", value: "״שמור, ללא תאונות״" },
  ],
  missingFromListing: ["היסטוריית טיפולים", "בעלות קודמת"],
  verified: [
    {
      label: "מספר בעלים",
      value: "3",
      status: "risk",
      note: "במודעה כתוב יד שנייה",
      source: "מאגר רישוי (מקור לדוגמה)",
      checkedAt: "12.10.2026",
    },
    {
      label: "בעלות קודמת",
      value: "חברת ליסינג",
      status: "check",
      note: "לא צוין במודעה",
      source: "מאגר רישוי (מקור לדוגמה)",
      checkedAt: "12.10.2026",
    },
    {
      label: "שנת ייצור",
      value: "2019",
      status: "ok",
      note: "תואם למודעה",
      source: "מאגר רישוי (מקור לדוגמה)",
      checkedAt: "12.10.2026",
    },
  ],
  price: {
    low: 68000,
    high: 73000,
    asking: 74900,
    scaleMin: 60000,
    scaleMax: 80000,
    basis: "השוואה ל-6 מודעות דומות (בדויות). מחיר מבוקש אינו מחיר עסקה.",
    confidence: "בינונית",
  },
  assessments: [
    {
      title: "הפער במספר הבעלים דורש הסבר",
      text: "ייתכן שזו טעות בתום לב, וייתכן שפרט הושמט. כדאי לברר לפני שקובעים פגישה.",
      status: "risk",
      basis: "השוואה בין המודעה לנתון שאומת",
    },
    {
      title: "חסר תיעוד לקילומטראז'",
      text: "82,000 ק״מ ב-7 שנים הם כ-11,700 בשנה. המספר לא אומת, ולכן כדאי לבקש חשבוניות טיפולים.",
      status: "check",
      basis: "חישוב מנתוני המודעה",
    },
  ],
  questions: [
    "למה במודעה כתוב יד שנייה אם רשומים 3 בעלים?",
    "יש חשבוניות טיפולים עם קריאות קילומטראז'?",
    "אפשר להביא את הרכב למכון בדיקה לבחירתי?",
  ],
  notChecked: ["מצב מכני ושלדה", "נזקי תאונה", "שעבודים ועיקולים"],
};
