import { cn } from "@/lib/utils";
import type { ButtonHTMLAttributes } from "react";

type Props = ButtonHTMLAttributes<HTMLButtonElement> & {
  tone?: "ember" | "ink" | "ghost" | "foam";
};

export function Button({ className, tone = "ember", type = "button", ...props }: Props) {
  return (
    <button
      type={type}
      className={cn(
        "inline-flex min-h-11 items-center justify-center gap-2 rounded-full px-5 text-sm font-semibold tracking-wide transition-transform duration-150 ease-out active:not-disabled:scale-[0.96] disabled:opacity-50",
        tone === "ember" && "bg-ember text-foam hover:bg-ember/90",
        tone === "ink" && "bg-ink text-foam hover:bg-dusk",
        tone === "foam" && "bg-foam text-ink hover:bg-peach",
        tone === "ghost" &&
          "bg-transparent text-foam ring-1 ring-foam/40 hover:bg-foam/10",
        className,
      )}
      {...props}
    />
  );
}
