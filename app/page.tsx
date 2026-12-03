import Link from "next/link";
import { Hero } from "@/components/sections-hero";
import { Container } from "@/components/ui/container";
import { profile } from "@/data/profile";
import { pageMetadata } from "@/lib/metadata";
import { getProject } from "@/lib/projects";

export const metadata = pageMetadata("AI Product Engineer in Ireland", profile.summary, "/");

const selectedWork = [
  {
    slug: "ai-authority-kernel",
    focus: "AI agent security",
    outcome: "An AI can request a tool action. A separate service decides whether to allow that exact action.",
    evidence: "Public code and documented approval, replay and recovery checks.",
  },
  {
    slug: "fluxo",
    focus: "Full-stack product engineering",
    outcome: "A mobile-first app for trying payment review and account activity with demo data.",
    evidence: "Try the public sandbox and inspect the repository’s payment validation checks.",
  },
] as const;

export default function Home() {
  const featured = selectedWork.map((item) => {
    const project = getProject(item.slug);
    if (!project) throw new Error(`The selected project ${item.slug} is missing.`);
    return { ...item, project };
  });

  return (
    <>
      <Hero />
      <section id="selected-work" tabIndex={-1} aria-labelledby="selected-work-title" className="scroll-mt-20 focus:outline-none">
        <Container className="py-11 sm:py-16">
          <h2 id="selected-work-title" className="display-heading">Selected work</h2>
          <div className="mt-7 grid gap-5 md:grid-cols-2" data-testid="selected-projects">
            {featured.map(({ project, focus, outcome, evidence }) => (
              <article key={project.slug} className="surface min-w-0 rounded-2xl border-t-2 border-t-sky-300/70 p-5 sm:p-7">
                <p className="technical-label">{focus}</p>
                <h3 className="mt-3 text-2xl font-semibold tracking-tight text-white">
                  <Link href={`/projects/${project.slug}`} className="rounded-sm hover:text-sky-300">{project.title}</Link>
                </h3>
                <p className="mt-2 text-sm font-medium text-slate-300">{project.maturity}</p>
                <p className="mt-4 leading-7 text-slate-200">{outcome}</p>
                <p className="mt-3 text-sm leading-6 text-slate-400">{evidence}</p>
                <Link
                  href={`/projects/${project.slug}`}
                  aria-label={`Read the ${project.title} case study`}
                  className="mt-4 inline-flex min-h-11 items-center gap-2 rounded-sm text-sm font-semibold text-sky-300 hover:text-sky-200"
                >
                  Read case study <span aria-hidden="true">→</span>
                </Link>
              </article>
            ))}
          </div>
          <Link href="/projects" className="mt-5 inline-flex min-h-11 items-center gap-2 rounded-sm text-sm font-semibold text-sky-300 hover:text-sky-200">
            Browse all projects <span aria-hidden="true">→</span>
          </Link>
        </Container>
      </section>
    </>
  );
}
