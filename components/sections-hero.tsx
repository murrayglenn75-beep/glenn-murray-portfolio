import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { locationAndAvailability, profile } from "@/data/profile";

export function Hero() {
  return (
    <section aria-labelledby="homepage-title" className="border-b border-white/[0.07]">
      <Container className="py-12 sm:py-16 md:py-20">
        <div className="max-w-3xl">
          <div className="flex items-center gap-4 sm:gap-6">
            <Image
              src="/images/glenn-murray-profile.webp"
              alt="Glenn Murray"
              width={88}
              height={88}
              unoptimized
              className="size-16 shrink-0 rounded-full border border-white/20 object-cover sm:size-[88px]"
            />
            <div className="min-w-0">
              <p className="eyebrow mb-2">{profile.name}</p>
              <h1 id="homepage-title" className="text-[clamp(2rem,5vw,4.5rem)] font-semibold leading-[1.05] tracking-[-0.045em] text-white">
                {profile.headline}
              </h1>
            </div>
          </div>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-200 sm:text-xl">
            I build AI products and agent workflows that keep people in control of important decisions.
          </p>
          <p className="mt-3 max-w-2xl text-base leading-7 text-slate-400">
            My background in industrial engineering and AI evaluation shapes how I map workflows, test failures and handle handoffs.
          </p>
          <p className="mt-4 text-sm font-medium text-slate-300">{locationAndAvailability}</p>
          <div className="mt-7 flex flex-wrap items-center gap-3">
            <Button href="#selected-work" className="bg-sky-300! text-slate-950! hover:bg-sky-200!">View selected work</Button>
            <Button href="/contact" secondary>Contact me</Button>
            <Link href="/resume" className="inline-flex min-h-11 items-center gap-2 rounded-md px-2 text-sm font-semibold text-sky-300 hover:text-sky-200">
              View résumé <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </Container>
    </section>
  );
}
