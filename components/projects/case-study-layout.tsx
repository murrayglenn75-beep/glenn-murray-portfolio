import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import type { Project, ProjectMedia } from "@/types/project";
import { Container } from "@/components/ui/container";
import { TechBadge } from "@/components/ui/tech-badge";

const sectionOrder = ["Executive Summary", "Business Problem", "Requirements", "Architecture", "Technology Stack", "Engineering Decisions", "AI Usage Boundaries", "Challenges", "Testing", "Validation", "Deployment Status", "Lessons Learned", "Future Improvements"];
type CaseStudyLayoutProps = { project: Project; previousProject?: Project; nextProject?: Project; walkthrough?: { id: string; content: ReactNode }; };
const highlightedSections = new Set(["Business Problem", "Architecture", "Engineering Decisions", "AI Usage Boundaries", "Testing", "Validation", "Deployment Status", "Lessons Learned"]);

function ProjectFigure({ media, priority = false }: { media: ProjectMedia; priority?: boolean }) {
  return <figure className="overflow-hidden rounded-2xl border border-white/10 bg-[var(--surface)]"><div className="relative aspect-video"><Image src={media.src} alt={media.alt} fill preload={priority} sizes="(min-width: 1024px) 720px, 100vw" className="object-cover" /></div>{media.caption && <figcaption className="border-t border-white/10 px-4 py-3 text-sm leading-6 text-slate-400">{media.caption}</figcaption>}</figure>;
}

export function CaseStudyLayout({ project, previousProject, nextProject, walkthrough }: CaseStudyLayoutProps) {
  const reviewFacts = [
    { label: "My role", value: project.role },
    { label: "What was tested", value: project.whatWasTested },
    { label: "Limits", value: project.verificationLimits },
  ].filter((fact) => fact.value);
  const links = [
    { label: "Open live sandbox", href: project.demoUrl, primary: true },
    { label: "Watch transfer walkthrough", href: walkthrough ? `#${walkthrough.id}` : undefined },
    { label: "Source code", href: project.repositoryUrl },
    { label: "Verification guide", href: project.evidenceUrl },
  ].filter((link) => link.href);

  return <article><Container className="py-6 md:py-8"><nav aria-label="Breadcrumb" className="text-sm text-slate-400"><ol className="flex flex-wrap items-center gap-2"><li><Link href="/" className="hover:text-white">Home</Link></li><li aria-hidden="true">/</li><li><Link href="/projects" className="hover:text-white">Projects</Link></li><li aria-hidden="true">/</li><li aria-current="page" className="text-slate-300">{project.title}</li></ol></nav></Container><header className="border-y border-white/[0.07] bg-white/[0.015]"><Container className="py-9 md:py-14">
    <p className="eyebrow">{project.positioning}</p>
    {project.startHere && <p className="mt-4 inline-flex rounded-full border border-blue-400/40 bg-blue-400/10 px-3 py-1 text-sm font-semibold text-blue-300">Start here</p>}
    <h1 className="page-heading mt-3 max-w-5xl">{project.title}</h1>
    <p className="mt-4 text-sm font-medium text-slate-300">Maturity: {project.maturity}</p>
    <p className="reading-width mt-4 text-base leading-7 text-slate-300 sm:text-lg">{project.summary}</p>
    {links.length > 0 && <nav aria-label="Project evidence" className="mt-5 flex flex-wrap gap-2 sm:gap-3">
      {links.map(({ label, href, primary }) => <a key={label} href={href} className={`inline-flex min-h-11 items-center rounded-md px-4 text-sm font-semibold ${primary ? "bg-sky-300 text-slate-950 hover:bg-sky-200" : "border border-white/20 text-sky-300 hover:bg-white/10"}`}>{label}</a>)}
    </nav>}
    {reviewFacts.length > 0 && <dl className="mt-6 grid max-w-4xl gap-3 rounded-xl border border-white/10 bg-white/[0.025] p-4 text-sm leading-6 sm:grid-cols-3 sm:p-5">
      {reviewFacts.map(({ label, value }) => <div key={label}><dt className="font-semibold text-white">{label}</dt><dd className="text-slate-300">{value}</dd></div>)}
    </dl>}
    <div className="mt-6 flex flex-wrap gap-2" aria-label="Technology stack">{project.stack.map((technology) => <TechBadge key={technology}>{technology}</TechBadge>)}</div>
    {project.coverImage && <div className="mt-10 max-w-4xl"><ProjectFigure media={project.coverImage} priority /></div>}</Container></header>{walkthrough?.content}<Container className="grid gap-12 py-16 md:py-24 lg:grid-cols-[220px_minmax(0,1fr)]"><aside className="h-fit lg:sticky lg:top-24"><p className="text-sm font-semibold text-slate-300">Engineering system</p><p className="mt-2 text-sm leading-6 text-slate-500">A documented record of system boundaries, validation, and operational learning.</p><Link href="/projects" className="mt-6 inline-block text-sm font-medium text-blue-400 hover:text-blue-300">&larr; All systems</Link></aside><div className="reading-width space-y-12">{sectionOrder.map((title) => { const id = `section-${title.toLowerCase().replaceAll(" ", "-").replaceAll("&", "and")}`; const content = title === "Technology Stack" ? project.stack.join(" · ") : project.sections[title]; return <section key={title} aria-labelledby={id} className={highlightedSections.has(title) ? "border-l-2 border-blue-400/60 pl-6" : ""}><h2 id={id} className="text-2xl font-semibold tracking-tight text-white md:text-3xl">{title}</h2><p className="mt-4 text-base leading-8 text-slate-400">{content}</p></section>; })}{project.architectureDiagram && <section aria-labelledby="architecture-diagram"><h2 id="architecture-diagram" className="text-2xl font-semibold tracking-tight text-white md:text-3xl">Architecture diagram</h2><div className="mt-5"><ProjectFigure media={project.architectureDiagram} /></div></section>}{project.screenshots && <section aria-labelledby="project-screenshots"><h2 id="project-screenshots" className="text-2xl font-semibold tracking-tight text-white md:text-3xl">Project screens</h2><div className="mt-5 space-y-5">{project.screenshots.map((screenshot) => <ProjectFigure key={screenshot.src} media={screenshot} />)}</div></section>}</div></Container><footer className="border-t border-white/[0.07] py-10 md:py-14"><Container className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">{previousProject ? <Link href={`/projects/${previousProject.slug}`} className="group text-sm text-slate-400 hover:text-white"><span className="block technical-label">Previous system</span><span className="mt-2 block font-medium">&larr; {previousProject.title}</span></Link> : <span />}{nextProject ? <Link href={`/projects/${nextProject.slug}`} className="group text-right text-sm text-slate-400 hover:text-white"><span className="block technical-label">Next system</span><span className="mt-2 block font-medium">{nextProject.title} &rarr;</span></Link> : <Link href="/projects" className="text-sm font-medium text-blue-400 hover:text-blue-300">Back to systems</Link>}</Container></footer></article>;
}
