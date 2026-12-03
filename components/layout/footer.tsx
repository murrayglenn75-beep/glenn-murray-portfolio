import Link from "next/link";
import { furtherNavigation } from "@/data/navigation";
import { contactDetails } from "@/data/profile";
import { Container } from "@/components/ui/container";
import { ExternalLink } from "@/components/ui/external-link";

export function Footer() {
  return (
    <footer className="border-t border-white/[0.07] bg-white/[0.015] py-7">
      <Container className="grid gap-3 text-sm text-slate-400">
        <nav aria-label="More about Glenn" className="flex flex-wrap gap-x-5 gap-y-1">
          {furtherNavigation.map((detail) => (
            <Link key={detail.href} href={detail.href} className="inline-flex min-h-11 items-center font-medium text-slate-300 hover:text-white">
              {detail.label}
            </Link>
          ))}
        </nav>
        <div className="flex flex-col justify-between gap-2 border-t border-white/[0.07] pt-3 sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} Glenn Murray</p>
          <div className="flex flex-wrap gap-x-5">
            {contactDetails.map((detail) => (
              <ExternalLink key={detail.href} href={detail.href} className="inline-flex min-h-11 items-center font-medium text-slate-300 hover:text-white">
                {detail.label}
              </ExternalLink>
            ))}
          </div>
        </div>
      </Container>
    </footer>
  );
}
