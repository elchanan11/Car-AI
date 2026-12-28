/** שם המותג זמני. שינוי כאן מעדכן את כל האתר. */
export const site = {
  name: "CarCheck AI",
  description:
    "שולחים מודעה של רכב יד שנייה ומקבלים דוח ברור בעברית: מה כתוב במודעה, מה אומת, מה דורש בירור ומה לשאול את המוכר.",
};

export const packages = [
  {
    id: "single",
    name: "בדיקה בודדת",
    price: 39,
    summary: "דוח מלא על מודעה אחת",
    fit: "כשכבר מצאתם רכב שמעניין אתכם",
  },
  {
    id: "bundle",
    name: "חבילת בדיקות",
    price: 79,
    summary: "3 דוחות מלאים, על 3 מודעות",
    fit: "כשאתם מתלבטים בין כמה מודעות",
  },
] as const;

export function formatPrice(amount: number) {
  return `${amount.toLocaleString("he-IL")} ₪`;
}
