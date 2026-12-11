import Image from "next/image";
import Link from "next/link";
import { media } from "@/content/catalog";
import { site } from "@/config/site";
import { cn } from "@/lib/cn";

export function Logo({ href, tone = "ink" }: { href: string; tone?: "ink" | "paper" }) {
  return (
    <Link href={href} aria-label={site.name} className="inline-flex shrink-0">
      <Image
        src={media.logo}
        alt=""
        width={420}
        height={180}
        priority
        className={cn("h-11 w-auto", tone === "paper" && "bg-white px-1")}
      />
    </Link>
  );
}
