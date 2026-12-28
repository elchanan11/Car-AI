import { z } from "zod";

export const MAX_SCREENSHOTS = 5;
export const MAX_SCREENSHOT_BYTES = 5 * 1024 * 1024;
export const SCREENSHOT_TYPES = ["image/jpeg", "image/png", "image/webp"];

export const purposes = [
  { id: "commute", label: "נסיעות יומיומיות לעבודה" },
  { id: "family", label: "רכב משפחתי" },
  { id: "new-driver", label: "נהג או נהגת חדשים" },
  { id: "work", label: "רכב לעבודה או לעסק" },
  { id: "other", label: "אחר" },
] as const;

export const packageIds = ["single", "bundle"] as const;
export type PackageId = (typeof packageIds)[number];

function normalizeUrl(value: string) {
  return value === "" || /^[a-z][a-z\d+.-]*:/i.test(value)
    ? value
    : `https://${value}`;
}

function normalizePhone(value: string) {
  return value.replace(/[^\d+]/g, "").replace(/^(\+972|972)0?/, "0");
}

/** סכמה אחת לדפדפן ולשרת. */
export const checkRequestSchema = z
  .object({
    packageId: z.enum(packageIds, "בחרו חבילה"),
    listingUrl: z
      .string()
      .trim()
      .max(2000, "הקישור ארוך מדי")
      .transform(normalizeUrl)
      .pipe(
        z.union([
          z.literal(""),
          z.url({ protocol: /^https?$/, hostname: z.regexes.domain }),
        ], "הקישור לא תקין. העתיקו את הכתובת המלאה של המודעה"),
      ),
    screenshots: z
      .array(
        z.object({
          name: z.string().max(255),
          type: z.string().refine((type) => SCREENSHOT_TYPES.includes(type)),
          size: z.number().int().positive().max(MAX_SCREENSHOT_BYTES),
        }),
      )
      .max(MAX_SCREENSHOTS, `אפשר לצרף עד ${MAX_SCREENSHOTS} תמונות`),
    budget: z
      .string()
      .trim()
      .transform((value) => value.replace(/[,\s₪]/g, ""))
      .pipe(z.string().regex(/^\d+$/, "כתבו את התקציב במספרים, למשל 75,000"))
      .transform(Number)
      .pipe(
        z
          .number()
          .min(1000, "התקציב צריך להיות לפחות 1,000 ₪")
          .max(2_000_000, "התקציב יכול להיות עד 2,000,000 ₪"),
      ),
    purpose: z.enum(
      purposes.map((purpose) => purpose.id),
      "בחרו למה הרכב ישמש אתכם",
    ),
    fullName: z.string().trim().min(2, "כתבו את השם שלכם").max(80, "השם ארוך מדי"),
    phone: z
      .string()
      .transform(normalizePhone)
      .pipe(
        z
          .string()
          .regex(/^0([23489]|5\d|7\d)\d{7}$/, "מספר הטלפון לא תקין. למשל 050-1234567"),
      ),
    email: z
      .string()
      .trim()
      .pipe(z.union([z.literal(""), z.email()], "כתובת האימייל לא תקינה")),
    acceptTerms: z.literal(true, "כדי לשלוח צריך לאשר את התנאים ואת מדיניות הפרטיות"),
  })
  .refine((data) => data.listingUrl !== "" || data.screenshots.length > 0, {
    path: ["listingUrl"],
    message: "הוסיפו קישור למודעה או לפחות צילום מסך אחד",
    // רץ גם כששדות אחרים שגויים, כדי להציג את כל השגיאות יחד
    when: ({ value }) => {
      const data = value as { listingUrl?: unknown; screenshots?: unknown };
      return typeof data?.listingUrl === "string" && Array.isArray(data.screenshots);
    },
  });

export type CheckRequestInput = z.input<typeof checkRequestSchema>;
export type CheckRequest = z.output<typeof checkRequestSchema>;
export type FieldErrors = Partial<Record<keyof CheckRequest, string[]>>;
