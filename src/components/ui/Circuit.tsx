import { cn } from "@/lib/cn";

type CircuitProps = {
  variant?: "mark" | "hero" | "footer";
  className?: string;
};

export function Circuit({ variant = "mark", className }: CircuitProps) {
  if (variant === "hero") {
    return (
      <svg
        viewBox="0 0 360 240"
        fill="none"
        aria-hidden="true"
        className={cn("h-auto w-full", className)}
      >
        <path
          d="M16 208H104V64H196V148H276V28H344"
          stroke="#0F3D44"
          strokeWidth="1.25"
          pathLength="1"
        />
        <path d="M104 64H36V20" stroke="#0F3D44" strokeWidth="1.25" pathLength="1" />
        <path d="M276 148H328V196" stroke="#3FD62B" strokeWidth="1.25" pathLength="1" />
        <circle cx="104" cy="208" r="4" fill="#0B0F0C" />
        <circle cx="104" cy="64" r="4.5" stroke="#0B0F0C" strokeWidth="1.25" />
        <circle cx="196" cy="64" r="4" fill="#3FD62B" />
        <circle cx="196" cy="148" r="4.5" stroke="#0F3D44" strokeWidth="1.25" fill="#F6F5F0" />
        <circle cx="276" cy="148" r="3.5" fill="#0B0F0C" />
        <circle cx="276" cy="28" r="4.5" stroke="#3FD62B" strokeWidth="1.25" />
        <circle cx="36" cy="20" r="3.5" fill="#3FD62B" />
        <circle cx="344" cy="28" r="4" stroke="#0B0F0C" strokeWidth="1.25" fill="#F6F5F0" />
        <circle cx="328" cy="196" r="4" fill="#0F3D44" />
      </svg>
    );
  }

  if (variant === "footer") {
    return (
      <svg
        viewBox="0 0 520 88"
        fill="none"
        aria-hidden="true"
        className={cn("h-auto w-full", className)}
      >
        <path
          d="M8 64H120V24H220V56H340V16H512"
          stroke="#C9C7BC"
          strokeWidth="1.25"
          pathLength="1"
        />
        <path d="M220 56H260V80" stroke="#3FD62B" strokeWidth="1.25" pathLength="1" />
        <circle cx="120" cy="64" r="4" fill="#F6F5F0" />
        <circle cx="120" cy="24" r="4.5" stroke="#C9C7BC" strokeWidth="1.25" />
        <circle cx="220" cy="24" r="4" fill="#3FD62B" />
        <circle cx="340" cy="56" r="4" fill="#F6F5F0" />
        <circle cx="340" cy="16" r="4.5" stroke="#3FD62B" strokeWidth="1.25" />
        <circle cx="260" cy="80" r="3.5" fill="#3FD62B" />
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 44 16"
      fill="none"
      aria-hidden="true"
      className={cn("h-4 w-11", className)}
    >
      <path
        d="M1 12.5H10V4H22V9.5H33V2H43"
        stroke="currentColor"
        strokeWidth="1.2"
        pathLength="1"
      />
      <circle cx="10" cy="12.5" r="1.7" fill="currentColor" />
      <circle cx="22" cy="4" r="1.8" fill="#3FD62B" />
      <circle cx="33" cy="9.5" r="1.9" stroke="currentColor" strokeWidth="1.1" />
    </svg>
  );
}
