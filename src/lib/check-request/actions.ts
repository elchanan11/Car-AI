"use server";

import { z } from "zod";
import { checkRequestSchema, type CheckRequestInput, type FieldErrors } from "./schema";
import { checkRequestService } from "./service";

export type SubmitResult =
  | { ok: true }
  | { ok: false; fieldErrors?: FieldErrors };

export async function submitCheckRequest(
  input: CheckRequestInput,
): Promise<SubmitResult> {
  // Server Action הוא endpoint ציבורי, ולכן בודקים שוב בשרת
  const parsed = checkRequestSchema.safeParse(input);
  if (!parsed.success) {
    return { ok: false, fieldErrors: z.flattenError(parsed.error).fieldErrors };
  }

  try {
    await checkRequestService.submit(parsed.data);
    return { ok: true };
  } catch {
    console.error("Check request submission failed");
    return { ok: false };
  }
}
