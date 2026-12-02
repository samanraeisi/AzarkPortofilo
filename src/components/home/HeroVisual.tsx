import Image from "next/image";
import { withBasePath } from "@/lib/base-path";

export function HeroVisual({ label }: { label: string }) {
  return (
    <div className="relative isolate mx-auto aspect-[1084/1451] w-full max-w-[24rem] lg:max-w-[29rem]">
      <div
        aria-hidden="true"
        className="absolute inset-[7%] border border-foreground/10"
        style={{ clipPath: "polygon(12% 0, 100% 0, 100% 88%, 88% 100%, 0 100%, 0 12%)" }}
      />
      <div
        aria-hidden="true"
        className="ambient-glow absolute inset-8 opacity-60 blur-3xl"
      />
      <Image
        src={withBasePath("/img/Split-Face%20Cybernetic%20Portrait.png")}
        alt={label}
        fill
        loading="eager"
        sizes="(min-width: 64rem) 29rem, (min-width: 40rem) 24rem, 86vw"
        className="object-contain object-top drop-shadow-[0_1rem_3rem_rgba(6,182,212,0.12)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-[7%] border border-complement/15"
        style={{ clipPath: "polygon(12% 0, 100% 0, 100% 88%, 88% 100%, 0 100%, 0 12%)" }}
      />
    </div>
  );
}
