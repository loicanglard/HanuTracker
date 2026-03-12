import { getStatus } from "@/lib/utils";
import type { ApplicationStatus } from "@/types";

interface Props {
  status: ApplicationStatus;
  small?: boolean;
}

export function StatusBadge({ status, small = false }: Props) {
  const s = getStatus(status);
  return (
    <span
      style={{
        background: s.bg,
        color: s.color,
        border: `1px solid ${s.border}`,
        padding: small ? "2px 8px" : "3px 10px",
        borderRadius: 20,
        fontSize: small ? 10 : 11,
        fontWeight: 600,
        letterSpacing: "0.02em",
        whiteSpace: "nowrap" as const,
        display: "inline-block",
      }}
    >
      {s.label}
    </span>
  );
}
