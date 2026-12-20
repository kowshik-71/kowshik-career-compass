import { createFileRoute } from "@tanstack/react-router";
import {
  ArrowRight,
  Award,
  Briefcase,
  Check,
  Code,
  Cpu,
  Database,
  Download,
  ExternalLink,
  GraduationCap,
  Mail,
  MapPin,
  Monitor,
  Phone,
  Presentation,
  Server,
  Sparkles,
  Target,
  Wrench,
  type LucideIcon,
} from "lucide-react";
import type { ReactNode } from "react";

import portrait from "@/assets/kowshik-portrait.jpeg.asset.json";
import { ContactForm } from "@/components/portfolio/ContactForm";
import { GithubIcon, LinkedinIcon } from "@/components/portfolio/icons";
import { SiteNav } from "@/components/portfolio/SiteNav";
import { Button } from "@/components/ui/button";
import {
  about,
  credentials,
  education,
  profile,
  projects,
  skillGroups,
  type CredentialKind,
  type SkillIcon,
} from "@/content/portfolio";

const pageTitle = `${profile.name} — ${profile.title}`;
const pageDescription =
  "Portfolio of Ramisetti Kowshik Kumar, a B.Tech Computer Science student from Eluru building apps with Python, JavaScript and MySQL. Open to internships and entry-level developer roles.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: pageTitle },
      { name: "description", content: pageDescription },
      { property: "og:title", content: pageTitle },
      { property: "og:description", content: pageDescription },
      { property: "og:type", content: "profile" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Index,
});

const skillIcons: Record<SkillIcon, LucideIcon> = {
  code: Code,
  frontend: Monitor,
  backend: Server,
  database: Database,
  tools: Wrench,
  concepts: Cpu,
};

const credentialIcons: Record<CredentialKind, LucideIcon> = {
  Certification: Award,
  Workshop: Presentation,
  Internship: Briefcase,
};

function SectionHeading({
  number,
  eyebrow,
  title,
  id,
}: {
  number: string;
  eyebrow: string;
  title: string;
  id: string;
}) {
  return (
    <div className="max-w-2xl">
      <p className="flex items-center gap-3 font-mono text-sm text-primary-glow">
        <span>{number}</span>
        <span aria-hidden="true" className="h-px w-10 bg-primary/60" />
        <span className="uppercase tracking-[0.18em]">{eyebrow}</span>
      </p>
      <h2 id={id} className="mt-4 text-3xl font-semibold text-balance sm:text-4xl">
        {title}
      </h2>
    </div>
  );
}

function Section({
  id,
  labelledBy,
  tinted = false,
  children,
}: {
  id: string;
  labelledBy: string;
  tinted?: boolean;
  children: ReactNode;
}) {
  return (
    <section
      id={id}
      aria-labelledby={labelledBy}
      className={tinted ? "border-y border-border bg-surface" : undefined}
    >
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28">{children}</div>
    </section>
  );
}

function Tag({ children }: { children: ReactNode }) {
  return (
    <span className="rounded-full border border-border bg-secondary/70 px-3 py-1 text-sm text-foreground">
      {children}
    </span>
  );
}

function Index() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-md focus:bg-primary focus:px-4 focus:py-2 focus:text-primary-foreground"
      >
        Skip to content
      </a>
      <SiteNav />

      <main id="main">
        {/* Hero */}
        <section id="home" aria-labelledby="hero-title" className="relative overflow-hidden">
          <div aria-hidden="true" className="absolute inset-0 hero-glow" />
          <div aria-hidden="true" className="absolute inset-0 bg-grid" />
          <div className="relative mx-auto grid max-w-6xl items-center gap-14 px-5 py-20 sm:px-8 sm:py-28 lg:grid-cols-[minmax(0,1fr)_auto] lg:gap-20 lg:py-32">
            <div className="order-2 min-w-0 lg:order-1">
              <p className="inline-flex items-center gap-2 rounded-full border border-border bg-secondary/60 px-4 py-1.5 text-sm text-muted-foreground">
                <span className="size-2 rounded-full bg-primary-glow" aria-hidden="true" />
                Open to internships &amp; entry-level roles
              </p>
              <h1
                id="hero-title"
                className="mt-6 text-4xl font-bold leading-[1.08] text-balance sm:text-5xl lg:text-6xl"
              >
                Ramisetti <span className="text-gradient">Kowshik Kumar</span>
              </h1>
              <p className="mt-4 font-display text-xl font-medium text-primary-glow sm:text-2xl">
                {profile.title}
              </p>
              <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground">
                {profile.intro}
              </p>
              <div className="mt-9 flex flex-wrap gap-3">
                <Button asChild variant="hero" size="xl">
                  <a href="#projects">
                    View Projects
                    <ArrowRight />
                  </a>
                </Button>
                <Button asChild variant="soft" size="xl">
                  <a href="#contact">Contact Me</a>
                </Button>
              </div>
              <ul className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-muted-foreground">
                <li className="flex items-center gap-2">
                  <MapPin className="size-4 text-primary" aria-hidden="true" />
                  {profile.location}
                </li>
                <li>
                  <a
                    href={profile.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 transition-colors hover:text-foreground"
                  >
                    <GithubIcon className="size-4" />
                    GitHub
                  </a>
                </li>
                <li>
                  <a
                    href={profile.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 transition-colors hover:text-foreground"
                  >
                    <LinkedinIcon className="size-4" />
                    LinkedIn
                  </a>
                </li>
              </ul>
            </div>

            <div className="order-1 justify-self-center lg:order-2">
              <div className="relative">
                <div
                  aria-hidden="true"
                  className="absolute -inset-6 rounded-full bg-primary/25 blur-3xl"
                />
                <div className="relative rounded-full bg-gradient-primary p-[3px] shadow-glow">
                  <div className="rounded-full bg-background p-2">
                    <img
                      src={portrait.url}
                      alt={`Portrait of ${profile.name}`}
                      width={320}
                      height={320}
                      fetchPriority="high"
                      decoding="async"
                      className="size-56 rounded-full object-cover object-[50%_18%] sm:size-72 lg:size-80"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* About */}
        <Section id="about" labelledBy="about-title" tinted>
          <div className="grid gap-12 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] lg:gap-16">
            <div>
              <SectionHeading number="01" eyebrow="About me" title={about.heading} id="about-title" />
              <div className="mt-8 space-y-5 text-lg leading-relaxed text-muted-foreground">
                {about.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </div>
            <div className="grid content-start gap-4">
              <article className="rounded-2xl border border-border bg-card p-6 shadow-card">
                <h3 className="flex items-center gap-3 text-base font-semibold">
                  <GraduationCap className="size-5 text-primary" aria-hidden="true" />
                  Education
                </h3>
                <p className="mt-3 text-muted-foreground">{about.education}</p>
              </article>
              <article className="rounded-2xl border border-border bg-card p-6 shadow-card">
                <h3 className="flex items-center gap-3 text-base font-semibold">
                  <Sparkles className="size-5 text-primary" aria-hidden="true" />
                  Interests
                </h3>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {about.interests.map((interest) => (
                    <li key={interest}>
                      <Tag>{interest}</Tag>
                    </li>
                  ))}
                </ul>
              </article>
              <article className="rounded-2xl border border-border bg-card p-6 shadow-card">
                <h3 className="flex items-center gap-3 text-base font-semibold">
                  <Target className="size-5 text-primary" aria-hidden="true" />
                  Career Goal
                </h3>
                <p className="mt-3 text-muted-foreground">{about.careerGoal}</p>
              </article>
            </div>
          </div>
        </Section>

        {/* Skills */}
        <Section id="skills" labelledBy="skills-title">
          <SectionHeading
            number="02"
            eyebrow="Technical skills"
            title="The tools I work with"
            id="skills-title"
          />
          <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {skillGroups.map((group) => {
              const Icon = skillIcons[group.icon];
              return (
                <li
                  key={group.category}
                  className="rounded-2xl border border-border bg-card p-6 shadow-card transition-colors hover:border-primary/50"
                >
                  <div className="flex items-center gap-3">
                    <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-accent text-primary-glow">
                      <Icon className="size-5" aria-hidden="true" />
                    </span>
                    <h3 className="text-base font-semibold">{group.category}</h3>
                  </div>
                  <ul className="mt-5 flex flex-wrap gap-2">
                    {group.skills.map((skill) => (
                      <li key={skill}>
                        <Tag>{skill}</Tag>
                      </li>
                    ))}
                  </ul>
                </li>
              );
            })}
          </ul>
        </Section>

        {/* Projects */}
        <Section id="projects" labelledBy="projects-title" tinted>
          <SectionHeading
            number="03"
            eyebrow="Projects"
            title="Things I've built"
            id="projects-title"
          />
          <ul className="mt-12 grid gap-6 lg:grid-cols-2">
            {projects.map((project, index) => (
              <li key={project.title}>
                <article className="flex h-full flex-col rounded-3xl border border-border bg-card p-7 shadow-card transition-[border-color,transform] duration-200 hover:-translate-y-1 hover:border-primary/50 sm:p-8">
                  <p className="font-mono text-sm text-primary-glow">
                    Project {String(index + 1).padStart(2, "0")}
                  </p>
                  <h3 className="mt-3 text-2xl font-semibold">{project.title}</h3>

                  <div className="mt-5 rounded-2xl border border-border bg-secondary/50 p-4">
                    <p className="text-xs font-medium uppercase tracking-[0.14em] text-primary-glow">
                      Problem solved
                    </p>
                    <p className="mt-2 text-foreground">{project.problem}</p>
                  </div>

                  <p className="mt-5 leading-relaxed text-muted-foreground">{project.description}</p>

                  <h4 className="mt-6 text-sm font-semibold">Key features</h4>
                  <ul className="mt-3 space-y-2 text-muted-foreground">
                    {project.features.map((feature) => (
                      <li key={feature} className="grid grid-cols-[auto_minmax(0,1fr)] gap-3">
                        <Check className="mt-1 size-4 text-primary" aria-hidden="true" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>

                  <h4 className="mt-6 text-sm font-semibold">Technologies</h4>
                  <ul className="mt-3 flex flex-wrap gap-2">
                    {project.technologies.map((technology) => (
                      <li key={technology}>
                        <Tag>{technology}</Tag>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-auto flex flex-wrap items-center gap-3 pt-8">
                    {project.github ? (
                      <Button asChild variant="soft" size="pill">
                        <a href={project.github} target="_blank" rel="noopener noreferrer">
                          <GithubIcon />
                          View code
                        </a>
                      </Button>
                    ) : null}
                    {project.demo ? (
                      <Button asChild variant="hero" size="pill">
                        <a href={project.demo} target="_blank" rel="noopener noreferrer">
                          <ExternalLink />
                          Live demo
                        </a>
                      </Button>
                    ) : null}
                    {!project.github && !project.demo ? (
                      <p className="rounded-full border border-dashed border-border px-4 py-2 text-sm text-muted-foreground">
                        Code and demo links to be added
                      </p>
                    ) : null}
                  </div>
                </article>
              </li>
            ))}
          </ul>
        </Section>

        {/* Education */}
        <Section id="education" labelledBy="education-title">
          <SectionHeading
            number="04"
            eyebrow="Education"
            title="Academic background"
            id="education-title"
          />
          <ol className="mt-12 space-y-6 border-l border-border pl-6 sm:pl-10">
            {education.map((entry) => (
              <li key={entry.degree} className="relative">
                <span
                  aria-hidden="true"
                  className="absolute -left-[calc(1.5rem+7px)] top-8 size-3.5 rounded-full border-2 border-background bg-gradient-primary sm:-left-[calc(2.5rem+7px)]"
                />
                <article className="rounded-3xl border border-border bg-card p-7 shadow-card sm:p-8">
                  <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                    <div className="min-w-0">
                      <h3 className="text-xl font-semibold">{entry.degree}</h3>
                      <p className="mt-1 text-muted-foreground">{entry.school}</p>
                    </div>
                    <p className="w-fit shrink-0 rounded-full border border-border bg-secondary/70 px-4 py-1.5 font-mono text-sm text-primary-glow">
                      {entry.period}
                    </p>
                  </div>
                  <dl className="mt-6 grid gap-4 border-t border-border pt-6">
                    {entry.details.map((detail) => (
                      <div key={detail.label} className="grid gap-1 sm:grid-cols-[12rem_minmax(0,1fr)] sm:gap-6">
                        <dt className="text-sm font-medium text-foreground">{detail.label}</dt>
                        <dd className="text-muted-foreground">{detail.value}</dd>
                      </div>
                    ))}
                  </dl>
                </article>
              </li>
            ))}
          </ol>
        </Section>

        {/* Certifications */}
        <Section id="certifications" labelledBy="certifications-title" tinted>
          <SectionHeading
            number="05"
            eyebrow="Certifications & achievements"
            title="Learning beyond the classroom"
            id="certifications-title"
          />
          <ul className="mt-12 grid gap-5 sm:grid-cols-2">
            {credentials.map((credential) => {
              const Icon = credentialIcons[credential.kind];
              return (
                <li
                  key={credential.title}
                  className="grid grid-cols-[auto_minmax(0,1fr)] gap-5 rounded-2xl border border-border bg-card p-6 shadow-card transition-colors hover:border-primary/50"
                >
                  <span className="grid size-12 place-items-center rounded-xl bg-accent text-primary-glow">
                    <Icon className="size-6" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <p className="font-mono text-xs uppercase tracking-[0.14em] text-primary-glow">
                      {credential.kind}
                    </p>
                    <h3 className="mt-2 text-lg font-semibold">{credential.title}</h3>
                    <p className="mt-1 text-muted-foreground">
                      {credential.issuer} · {credential.date}
                    </p>
                  </div>
                </li>
              );
            })}
          </ul>
        </Section>

        {/* Contact */}
        <Section id="contact" labelledBy="contact-title">
          <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.25fr)] lg:gap-16">
            <div>
              <SectionHeading
                number="06"
                eyebrow="Contact"
                title="Let's talk about your next opening"
                id="contact-title"
              />
              <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
                I'm available for internships and entry-level software developer roles. Reach me
                directly or write a message here.
              </p>
              <ul className="mt-8 grid gap-3">
                <li>
                  <a
                    href={`mailto:${profile.email}`}
                    className="grid grid-cols-[auto_minmax(0,1fr)] items-center gap-4 rounded-2xl border border-border bg-card p-4 transition-colors hover:border-primary/50"
                  >
                    <span className="grid size-10 place-items-center rounded-xl bg-accent text-primary-glow">
                      <Mail className="size-5" aria-hidden="true" />
                    </span>
                    <span className="min-w-0">
                      <span className="block text-sm text-muted-foreground">Email</span>
                      <span className="block break-all font-medium">{profile.email}</span>
                    </span>
                  </a>
                </li>
                <li>
                  <a
                    href={profile.phoneHref}
                    className="grid grid-cols-[auto_minmax(0,1fr)] items-center gap-4 rounded-2xl border border-border bg-card p-4 transition-colors hover:border-primary/50"
                  >
                    <span className="grid size-10 place-items-center rounded-xl bg-accent text-primary-glow">
                      <Phone className="size-5" aria-hidden="true" />
                    </span>
                    <span className="min-w-0">
                      <span className="block text-sm text-muted-foreground">Phone</span>
                      <span className="block font-medium">{profile.phoneDisplay}</span>
                    </span>
                  </a>
                </li>
              </ul>
              <div className="mt-5 flex flex-wrap gap-3">
                <Button asChild variant="soft" size="pill">
                  <a href={profile.linkedin} target="_blank" rel="noopener noreferrer">
                    <LinkedinIcon />
                    LinkedIn
                  </a>
                </Button>
                <Button asChild variant="soft" size="pill">
                  <a href={profile.github} target="_blank" rel="noopener noreferrer">
                    <GithubIcon />
                    GitHub
                  </a>
                </Button>
                <Button asChild variant="soft" size="pill">
                  <a href={profile.resume} target="_blank" rel="noopener noreferrer">
                    <Download />
                    Resume
                  </a>
                </Button>
              </div>
            </div>
            <ContactForm />
          </div>
        </Section>
      </main>

      <footer className="border-t border-border bg-surface">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-10 sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <div>
            <p className="font-display font-semibold">{profile.name}</p>
            <p className="mt-1 text-sm text-muted-foreground">{profile.tagline}</p>
          </div>
          <ul className="flex items-center gap-2">
            <li>
              <Button asChild variant="soft" size="icon-lg" className="rounded-full">
                <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn profile">
                  <LinkedinIcon />
                </a>
              </Button>
            </li>
            <li>
              <Button asChild variant="soft" size="icon-lg" className="rounded-full">
                <a href={profile.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub profile">
                  <GithubIcon />
                </a>
              </Button>
            </li>
            <li>
              <Button asChild variant="soft" size="icon-lg" className="rounded-full">
                <a href={`mailto:${profile.email}`} aria-label="Send an email">
                  <Mail />
                </a>
              </Button>
            </li>
          </ul>
        </div>
      </footer>
    </div>
  );
}
