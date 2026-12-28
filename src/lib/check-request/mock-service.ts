import type { CheckRequestService } from "./service";

/** לא שומר, לא שולח ולא רושם ללוג דבר מהפנייה. */
export const mockCheckRequestService: CheckRequestService = {
  isLive: false,
  async submit() {},
};
