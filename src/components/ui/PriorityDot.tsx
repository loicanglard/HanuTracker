import { PRIORITY_COLORS } from "@/lib/constants";
import type { Priority } from "@/types";

export function PriorityDot({ priority }: { priority: Priority }) {
  const color = PRIORITY_COLORS[priority];
  return (
    <span
      title={`Priority: ${priority}`}
      style={{
        width: 7,
        height: 7,
        borderRadius: "50%",
        background: color,
        display: "inline-block",
        flexShrink: 0,
      }}
    />
  );
}
