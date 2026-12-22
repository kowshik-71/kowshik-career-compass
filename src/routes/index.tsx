import { createFileRoute } from "@tanstack/react-router";
import {
  ArrowRight,
  Award,
  Briefcase,
  Check,
  Code,
  Cpu,
  Database,
  ExternalLink,
  GraduationCap,
  Mail,
  MapPin,
  Monitor,
  Phone,
  Presentation,
  Server,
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
  sectionIntros,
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
  description,
}: {
  number: string;
  eyebrow: string;
  title: string;
  id: string;
  description?: string;
}) {
  return (
    <header className="mb-10 max-w-2xl sm:mb-14">
      <p className="flex items-center gap-3 font-mono text-sm text-primary-glow">
        <span>{number}</span>
        <span aria-hidden="true" className="h-px w-8 bg-primary/60" />
        <span>{eyebrow}</span>
      </p>
      <h2 id={id} className="mt-3 text-3xl font-semibold text-balance sm:text-4xl">
        {title}
      </h2>
      {description ? (
        <p className="mt-4 text-base leading-relaxed text-muted-foreground sm:text-lg">
          {description}
        </p>
      ) : null}
    </header>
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
      className={tinted ? "bg-surface py-20 sm:py-28" : "py-20 sm:py-28"}
    >
      <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">{children}</div>
    </section>
  );
}

function Tag({ children }: { children: ReactNode }) {
  return (
    <span className="inline-block rounded-lg border border-input bg-secondary/60 px-3 py-1.5 text-sm text-foreground">
      {children}
    </span>
  );
}

function Fact({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="panel p-5">
      <dt className="font-mono text-xs uppercase tracking-wider text-primary-glow">{label}</dt>
      <dd className="mt-2 text-base text-foreground">{children}</dd>
    </div>
  );
}

function ContactRow({
  href,
  label,
  value,
  icon,
  external = false,
}: {
  href: string;
  label: string;
  value: string;
  icon: ReactNode;
  external?: boolean;
}) {
  return (
    <li>
      <a
        href={href}
        {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
        className="panel grid grid-cols-[auto_minmax(0,1fr)] items-center gap-4 p-4 focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring"
      >
        <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-primary/15 text-primary-glow [&_svg]:size-5">
          {icon}
        </span>
        <span className="min-w-0">
          <span className="block font-mono text-xs uppercase tracking-wider text-muted-foreground">
            {label}
          </span>
          <span className="block break-words text-base font-medium text-foreground">{value}</span>
        </span>
      </a>
    </li>
  );
}

function Index() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-lg focus:bg-primary focus:px-4 focus:py-2 focus:text-primary-foreground"
      >
        Skip to content
      </a>
      <SiteNav />

      <main id="main">
        {/* Hero */}
        <section id="home" aria-labelledby="home-title" className="relative overflow-hidden bg-hero">
          <div className="relative mx-auto grid w-full max-w-6xl grid-cols-[minmax(0,1fr)_auto] items-center gap-x-4 px-5 py-16 sm:gap-x-8 sm:px-8 sm:py-24 md:grid-cols-[minmax(0,1.25fr)_minmax(0,0.75fr)] md:gap-x-12 lg:py-32">
            <div className="col-span-2 min-w-0 md:col-span-1 md:col-start-1">
              <p className="inline-flex max-w-full items-center gap-2 rounded-full border border-primary/40 bg-primary/10 px-3 py-1.5 text-sm text-foreground">
                <span className="size-2 shrink-0 rounded-full bg-primary-glow" aria-hidden="true" />
                {profile.availability}
              </p>
            </div>

            <div className="min-w-0 md:col-start-1">
              <h1
                id="home-title"
                className="mt-6 text-4xl font-bold leading-[1.08] sm:text-5xl lg:text-6xl"
              >
                Ramisetti <span className="text-gradient">Kowshik Kumar</span>
              </h1>
              <p className="mt-4 font-display text-xl font-medium text-primary-glow sm:text-2xl">
                {profile.title}
              </p>
            </div>

            {/* Photo: beside the name on every screen size */}
            <div className="w-28 justify-self-end sm:w-44 md:col-start-2 md:row-span-3 md:row-start-1 md:w-full md:max-w-sm md:justify-self-center">
              <div className="relative">
                <div
                  aria-hidden="true"
                  className="absolute -inset-6 rounded-full bg-primary/25 blur-3xl"
                />
                <div className="relative rounded-full bg-gradient-primary p-[3px] shadow-glow">
                  <div className="rounded-full bg-background p-1 sm:p-2">
                    <img
                      src={portrait.url}
                      alt={`Portrait of ${profile.name}`}
                      width={400}
                      height={400}
                      fetchPriority="high"
                      decoding="async"
                      className="aspect-square w-full rounded-full object-cover object-[50%_18%]"
                    />
                  </div>
                </div>
              </div>
            </div>

            <div className="col-span-2 min-w-0 md:col-span-1 md:col-start-1">
              <p className="mt-6 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
                {profile.intro}
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Button asChild variant="hero" size="xl">
                  <a href="#projects">
                    View Projects
                    <ArrowRight />
                  </a>
                </Button>
                <Button asChild variant="soft" size="xl">
                  <a href="#contact">
                    <Mail />
                    Contact Me
                  </a>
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
          </div>
        </section>

        {/* About */}
        <Section id="about" labelledBy="about-title">
          <SectionHeading number="01" eyebrow="About me" title={about.heading} id="about-title" />
          <div className="grid gap-8 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)]">
            <div className="space-y-5 text-base leading-relaxed text-muted-foreground sm:text-lg">
              {about.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
            <dl className="grid content-start gap-4 sm:grid-cols-2">
              <Fact label="Education">{about.education}</Fact>
              <Fact label="Interests">{about.interests.join(", ")}</Fact>
              <Fact label="Strengths">{about.strengths.join(", ")}</Fact>
              <Fact label="Career goal">{about.careerGoal}</Fact>
            </dl>
          </div>
        </Section>

        {/* Skills */}
        <Section id="skills" labelledBy="skills-title" tinted>
          <SectionHeading
            number="02"
            eyebrow="Technical skills"
            title="Tools and concepts I work with"
            id="skills-title"
            description={sectionIntros.skills}
          />
          <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {skillGroups.map((group) => {
              const Icon = skillIcons[group.icon];
              return (
                <li key={group.category} className="panel p-6">
                  <div className="flex items-center gap-3">
                    <Icon className="size-5 shrink-0 text-primary-glow" aria-hidden="true" />
                    <h3 className="text-lg font-semibold">{group.category}</h3>
                  </div>
                  <ul className="mt-4 flex flex-wrap gap-2" aria-label={`${group.category} skills`}>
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
        <Section id="projects" labelledBy="projects-title">
          <SectionHeading
            number="03"
            eyebrow="Projects"
            title="Things I've built"
            id="projects-title"
            description={sectionIntros.projects}
          />
          <ul className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {projects.map((project) => (
              <li key={project.title}>
                <article className="panel flex h-full flex-col p-6 hover:-translate-y-1">
                  <img
                    src={project.image}
                    alt={project.imageAlt}
                    loading="lazy"
                    width={1200}
                    height={675}
                    className="mb-5 aspect-video w-full rounded-xl border border-border object-cover"
                  />
                  <h3 className="text-xl font-semibold">{project.title}</h3>

                  <div className="mt-4 rounded-xl border border-border bg-secondary/50 p-4">
                    <p className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-primary-glow">
                      <Target className="size-3.5" aria-hidden="true" />
                      Problem solved
                    </p>
                    <p className="mt-1.5 text-sm leading-relaxed text-foreground">
                      {project.problem}
                    </p>
                  </div>

                  <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                    {project.description}
                  </p>

                  <h4 className="mt-5 text-sm font-semibold">Key features</h4>
                  <ul className="mt-2 space-y-1.5 text-sm text-muted-foreground">
                    {project.features.map((feature) => (
                      <li key={feature} className="flex gap-2">
                        <Check className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
                        <span className="min-w-0">{feature}</span>
                      </li>
                    ))}
                  </ul>

                  <h4 className="mt-5 text-sm font-semibold">Technologies</h4>
                  <ul className="mt-2 flex flex-wrap gap-2">
                    {project.technologies.map((technology) => (
                      <li key={technology}>
                        <Tag>{technology}</Tag>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-auto pt-6">
                    <div className="flex flex-wrap gap-3">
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
                    </div>
                    {!project.github && !project.demo ? (
                      <p className="text-xs text-muted-foreground">
                        Code and demo links to be added.
                      </p>
                    ) : null}
                  </div>
                </article>
              </li>
            ))}
          </ul>
        </Section>

        {/* Education */}
        <Section id="education" labelledBy="education-title" tinted>
          <SectionHeading
            number="04"
            eyebrow="Education"
            title="Academic background"
            id="education-title"
          />
          <ol className="relative space-y-6 border-l border-border pl-6 sm:pl-10">
            {education.map((entry) => (
              <li key={entry.degree} className="relative">
                <span
                  aria-hidden="true"
                  className="absolute -left-[calc(1.5rem+6px)] top-7 grid size-3 place-items-center rounded-full bg-gradient-primary ring-4 ring-surface sm:-left-[calc(2.5rem+6px)]"
                />
                <article className="panel p-6">
                  <div className="flex flex-wrap items-start justify-between gap-x-4 gap-y-2">
                    <div className="min-w-0">
                      <h3 className="flex items-center gap-2 text-xl font-semibold">
                        <GraduationCap className="size-5 shrink-0 text-primary-glow" aria-hidden="true" />
                        {entry.degree}
                      </h3>
                      <p className="mt-1 text-base text-muted-foreground">{entry.school}</p>
                    </div>
                    <p className="rounded-full bg-secondary px-3 py-1 font-mono text-xs text-foreground">
                      {entry.period}
                    </p>
                  </div>
                  <ul className="mt-4 list-disc space-y-1.5 pl-5 text-sm text-muted-foreground marker:text-primary">
                    {entry.details.map((detail) => (
                      <li key={detail.label}>
                        <span className="font-medium text-foreground">{detail.label}:</span>{" "}
                        {detail.value}
                      </li>
                    ))}
                  </ul>
                </article>
              </li>
            ))}
          </ol>
        </Section>

        {/* Certifications */}
        <Section id="certifications" labelledBy="certifications-title">
          <SectionHeading
            number="05"
            eyebrow="Certifications & achievements"
            title="Learning beyond the classroom"
            id="certifications-title"
            description={sectionIntros.certifications}
          />
          <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {credentials.map((credential) => {
              const Icon = credentialIcons[credential.kind];
              return (
                <li key={credential.title} className="panel flex flex-col p-6">
                  <p className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-primary-glow">
                    <Icon className="size-4" aria-hidden="true" />
                    {credential.kind}
                  </p>
                  <h3 className="mt-3 text-lg font-semibold">{credential.title}</h3>
                  <p className="mt-1 text-sm text-muted-foreground">
                    {credential.issuer} · {credential.date}
                  </p>
                </li>
              );
            })}
          </ul>
        </Section>

        {/* Contact */}
        <Section id="contact" labelledBy="contact-title" tinted>
          <SectionHeading
            number="06"
            eyebrow="Contact"
            title="Let's talk"
            id="contact-title"
            description={sectionIntros.contact}
          />
          <div className="grid gap-8 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
            <ul className="grid content-start gap-4">
              <ContactRow
                href={`mailto:${profile.email}`}
                label="Email"
                value={profile.email}
                icon={<Mail aria-hidden="true" />}
              />
              <ContactRow
                href={profile.phoneHref}
                label="Phone"
                value={profile.phoneDisplay}
                icon={<Phone aria-hidden="true" />}
              />
              <ContactRow
                href={profile.linkedin}
                label="LinkedIn"
                value={profile.linkedinLabel}
                icon={<LinkedinIcon />}
                external
              />
              <ContactRow
                href={profile.github}
                label="GitHub"
                value={profile.githubLabel}
                icon={<GithubIcon />}
                external
              />
            </ul>
            <ContactForm />
          </div>
        </Section>
      </main>

      <footer className="border-t border-border bg-background">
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
