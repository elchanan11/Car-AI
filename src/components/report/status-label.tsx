import { CircleAlertIcon, CircleCheckIcon, CircleHelpIcon } from "lucide-react";
import type { Status } from "@/content/sample-report";
import { cn } from "@/lib/utils";

const statuses = {
  ok: { label: "תקין", icon: CircleCheckIcon, color: "text-status-ok" },
  check: { label: "לבירור", icon: CircleHelpIcon, color: "text-status-check" },
  risk: { label: "סיכון", icon: CircleAlertIcon, color: "text-status-risk" },
};

export function StatusLabel({ status }: { status: Status }) {
  const { label, icon: Icon, color } = statuses[status];
  return (
    <span
      className={cn(
        "inline-flex shrink-0 items-center gap-1 text-sm font-bold whitespace-nowrap",
        color,
      )}
    >
      <Icon aria-hidden className="size-4" />
      {label}
    </span>
  );
}
