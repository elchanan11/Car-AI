"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useRef, useState, useTransition } from "react";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { formatPrice, packages } from "@/content/site";
import { submitCheckRequest } from "@/lib/check-request/actions";
import {
  checkRequestSchema,
  purposes,
  type CheckRequestInput,
  type FieldErrors,
  type PackageId,
} from "@/lib/check-request/schema";
import { Field, fieldAria, FieldError } from "./field";
import { ScreenshotUploader, type Screenshot } from "./screenshot-uploader";

const legend = "text-xl font-bold";

function readForm(form: HTMLFormElement, screenshots: Screenshot[]) {
  const data = new FormData(form);
  const text = (name: string) => String(data.get(name) ?? "");
  return {
    packageId: text("packageId"),
    listingUrl: text("listingUrl"),
    // רק פרטי הקבצים. עם חיבור Backend, הקבצים יועלו ישירות לאחסון
    screenshots: screenshots.map(({ file }) => ({
      name: file.name,
      type: file.type,
      size: file.size,
    })),
    budget: text("budget"),
    purpose: text("purpose"),
    fullName: text("fullName"),
    phone: text("phone"),
    email: text("email"),
    acceptTerms: data.get("acceptTerms") === "on",
  };
}

export function CheckForm({
  defaultPackage,
  isLive,
}: {
  defaultPackage: PackageId;
  isLive: boolean;
}) {
  const router = useRouter();
  const formRef = useRef<HTMLFormElement>(null);
  const [isPending, startTransition] = useTransition();
  const [screenshots, setScreenshots] = useState<Screenshot[]>([]);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [submitFailed, setSubmitFailed] = useState(false);

  function clearError(name: string) {
    setErrors((current) => ({ ...current, [name]: undefined }));
  }

  function showErrors(fieldErrors: FieldErrors) {
    setErrors(fieldErrors);
    // אחרי הרינדור, מעבירים פוקוס לשדה השגוי הראשון
    requestAnimationFrame(() =>
      formRef.current
        ?.querySelector<HTMLElement>('[aria-invalid="true"]:not([aria-hidden])')
        ?.focus(),
    );
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitFailed(false);

    const input = readForm(event.currentTarget, screenshots);
    const parsed = checkRequestSchema.safeParse(input);
    if (!parsed.success) {
      showErrors(z.flattenError(parsed.error).fieldErrors);
      return;
    }

    setErrors({});
    startTransition(async () => {
      try {
        const result = await submitCheckRequest(input as CheckRequestInput);
        if (result.ok) {
          router.push("/check/success");
        } else if (result.fieldErrors) {
          showErrors(result.fieldErrors);
        } else {
          setSubmitFailed(true);
        }
      } catch {
        setSubmitFailed(true);
      }
    });
  }

  return (
    // method="post" מונע דליפת פרטים ל-URL אם שולחים לפני שה-JavaScript נטען
    <form
      ref={formRef}
      method="post"
      noValidate
      onSubmit={handleSubmit}
      onChange={(event) => clearError(event.target.getAttribute("name") ?? "")}
      className="space-y-10"
    >
      <fieldset className="space-y-4">
        <legend className={legend}>איזו בדיקה?</legend>
        <RadioGroup
          name="packageId"
          defaultValue={defaultPackage}
          aria-label="סוג הבדיקה"
          className="grid gap-3 sm:grid-cols-2"
        >
          {packages.map((item) => (
            <Label
              key={item.id}
              className="cursor-pointer items-start gap-3 rounded-lg border border-input bg-card p-4 text-base leading-normal has-data-checked:border-primary has-data-checked:bg-accent"
            >
              <RadioGroupItem value={item.id} className="mt-0.5" />
              <span>
                <span className="block font-bold">
                  {item.name}, {formatPrice(item.price)}
                </span>
                <span className="block font-normal text-muted-foreground">
                  {item.summary}
                </span>
              </span>
            </Label>
          ))}
        </RadioGroup>
        <p className="text-sm text-muted-foreground">
          לא מתבצע חיוב. בחבילה שולחים עכשיו את המודעה הראשונה.
        </p>
      </fieldset>

      <fieldset className="space-y-5">
        <legend className={legend}>המודעה</legend>
        <p className="mt-1 text-muted-foreground">קישור, צילומי מסך או גם וגם.</p>
        <Field id="listingUrl" label="קישור למודעה" errors={errors.listingUrl}>
          <Input
            {...fieldAria("listingUrl", errors.listingUrl)}
            name="listingUrl"
            type="url"
            inputMode="url"
            dir="ltr"
            placeholder="https://"
            autoComplete="off"
          />
        </Field>
        <ScreenshotUploader
          screenshots={screenshots}
          onChange={(next) => {
            setScreenshots(next);
            clearError("listingUrl");
            clearError("screenshots");
          }}
        />
        <FieldError id="screenshots-error" errors={errors.screenshots} />
      </fieldset>

      <fieldset className="space-y-5">
        <legend className={legend}>מה אתם מחפשים</legend>
        <Field id="budget" label="תקציב בשקלים" errors={errors.budget}>
          <Input
            {...fieldAria("budget", errors.budget)}
            name="budget"
            inputMode="numeric"
            placeholder="75,000"
            autoComplete="off"
          />
        </Field>
        <Field id="purpose" label="למה הרכב ישמש?" errors={errors.purpose}>
          <Select name="purpose" onValueChange={() => clearError("purpose")}>
            <SelectTrigger {...fieldAria("purpose", errors.purpose)}>
              <SelectValue placeholder="בחרו מטרה" />
            </SelectTrigger>
            <SelectContent position="popper">
              {purposes.map((purpose) => (
                <SelectItem key={purpose.id} value={purpose.id}>
                  {purpose.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </Field>
      </fieldset>

      <fieldset className="space-y-5">
        <legend className={legend}>איך נחזור אליכם</legend>
        {!isLive && (
          <p className="mt-1 font-medium text-status-check">
            האתר בהדגמה, אז אין צורך להזין פרטים אמיתיים.
          </p>
        )}
        <Field id="fullName" label="שם מלא" errors={errors.fullName}>
          <Input
            {...fieldAria("fullName", errors.fullName)}
            name="fullName"
            autoComplete="name"
          />
        </Field>
        <Field id="phone" label="טלפון" errors={errors.phone}>
          <Input
            {...fieldAria("phone", errors.phone)}
            name="phone"
            type="tel"
            dir="ltr"
            className="text-right"
            autoComplete="tel"
          />
        </Field>
        <Field id="email" label="אימייל (לא חובה)" errors={errors.email}>
          <Input
            {...fieldAria("email", errors.email)}
            name="email"
            type="email"
            dir="ltr"
            className="text-right"
            autoComplete="email"
          />
        </Field>
      </fieldset>

      <div className="space-y-4 border-t pt-8">
        <div className="flex items-start gap-3">
          <Checkbox
            {...fieldAria("acceptTerms", errors.acceptTerms)}
            name="acceptTerms"
            onCheckedChange={() => clearError("acceptTerms")}
            className="mt-0.5"
          />
          <Label htmlFor="acceptTerms" className="block text-base leading-normal font-normal">
            קראתי ואני מאשר/ת את{" "}
            <Link href="/terms" target="_blank" className="font-medium text-primary underline">
              תנאי השימוש
            </Link>{" "}
            ואת{" "}
            <Link href="/privacy" target="_blank" className="font-medium text-primary underline">
              מדיניות הפרטיות
            </Link>
          </Label>
        </div>
        <FieldError id="acceptTerms-error" errors={errors.acceptTerms} />

        {submitFailed && (
          <p role="alert" className="rounded-lg border border-destructive bg-card p-4 font-medium text-destructive">
            הבקשה לא נשלחה. הפרטים נשארו בטופס, אפשר לנסות שוב.
          </p>
        )}

        <Button
          type="submit"
          variant="cta"
          size="xl"
          disabled={isPending}
          className="w-full sm:w-auto sm:px-10"
        >
          {isPending ? "שולחים…" : "שליחת הבקשה"}
        </Button>
      </div>
    </form>
  );
}
