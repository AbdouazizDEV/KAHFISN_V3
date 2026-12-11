import { Band } from "@/components/ui/Band";
import { IndexLabel } from "@/components/ui/IndexLabel";
import { home } from "@/content/home";

export function Promise() {
  return (
    <Band>
      <IndexLabel>{home.promise.index}</IndexLabel>
      <p className="mt-6 max-w-4xl text-balance font-display text-[clamp(1.8rem,3.6vw,3rem)] font-extrabold leading-[1.05] tracking-[-0.04em]">
        {home.promise.text}
      </p>
    </Band>
  );
}
