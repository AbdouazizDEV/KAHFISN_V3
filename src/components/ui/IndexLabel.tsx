import { cn } from "@/lib/cn";

export function IndexLabel({
  children,
  tone = "teal",
}: {
  children: string;
  tone?: "teal" | "green";
}) {
  return (
    <p
      className={cn(
        "font-mono text-[11px] uppercase tracking-[0.18em]",
        tone === "green" ? "text-green" : "text-teal",
      )}
    >
      {children}
    </p>
  );
}
