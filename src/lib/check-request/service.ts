import { mockCheckRequestService } from "./mock-service";
import type { CheckRequest } from "./schema";

export interface CheckRequestService {
  /**
   * האם פניות באמת מגיעות ליעד. כל עוד false, האתר מציג שהוא הדגמה
   * וחסום לאינדוקס. להעביר ל-true רק אחרי בדיקה מקצה לקצה.
   */
  isLive: boolean;
  /** זורק שגיאה אם הפנייה לא נשמרה. */
  submit(request: CheckRequest): Promise<void>;
}

/** נקודת החיבור היחידה ל-Backend. */
export const checkRequestService: CheckRequestService = mockCheckRequestService;
