import { cn } from "@/lib/utils";

export function Mark({
  className,
  onDark = false,
}: {
  className?: string;
  onDark?: boolean;
}) {
  return (
    <svg
      viewBox="0 0 32 32"
      className={cn("size-8 shrink-0", className)}
      aria-hidden="true"
    >
      <rect width="32" height="32" rx="8" fill={onDark ? "var(--color-foam)" : "var(--color-ink)"} />
      <path fill="var(--color-ember)" d="M16 5.5 24 17.5h-5.2L16 12.2l-2.8 5.3H8z" />
      <rect x="8" y="21.2" width="16" height="3.6" rx="1.8" fill="var(--color-lagoon)" />
    </svg>
  );
}
