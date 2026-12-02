import { useState } from "react";
import { ExternalLink, Eye, Github } from "lucide-react";
import { Reveal } from "./Reveal";
import { CONTACT } from "./data";
import { ALHADI_CARGO_PROJECT } from "./alhadi-cargo-data";
import { AlhadiProjectModal } from "./AlhadiProjectModal";
import eventease from "@/assets/p-eventease.jpg";
import bachat from "@/assets/p-bachat.jpg";
import internmate from "@/assets/p-internmate.jpg";
import news from "@/assets/p-news.jpg";
import tasks from "@/assets/p-tasks.jpg";

const PROJECTS = [
  {
    name: "Event Ease",
    image: eventease,
    description:
      "Flutter event management application with Firebase Authentication, Firestore Database, and a modern responsive UI.",
    tech: ["Flutter", "Firebase", "Provider"],
  },
  {
    name: "Smart Bachat",
    image: bachat,
    description:
      "Personal expense tracking application with a beautiful UI and a local SQLite database.",
    tech: ["Flutter", "SQLite", "Charts"],
  },
  {
    name: "KP InternMate",
    image: internmate,
    description: "Intern management application with CRUD operations and Provider state management.",
    tech: ["Flutter", "SQLite", "Provider"],
  },
  {
    name: "News API",
    image: news,
    description: "Real-time news application powered by REST APIs with clean list and detail views.",
    tech: ["Flutter", "REST API"],
  },
  {
    name: "Flutter Internship Tasks",
    image: tasks,
    description:
      "Collection of Flutter practice applications demonstrating clean architecture and responsive UI.",
    tech: ["Flutter", "Firebase", "SQLite"],
  },
];

export function Projects() {
  const [alhadiOpen, setAlhadiOpen] = useState(false);

  return (
    <section id="projects" className="relative py-24">
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
        <Reveal>
          <p className="font-display text-sm font-semibold tracking-widest text-primary uppercase">
            Projects
          </p>
          <h2 className="mt-3 max-w-2xl text-3xl font-bold sm:text-4xl">
            Selected work from my Flutter journey
          </h2>
        </Reveal>

        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          <Reveal delay={0}>
            <article className="glass lift group flex h-full flex-col overflow-hidden rounded-3xl">
              <button
                type="button"
                onClick={() => setAlhadiOpen(true)}
                className="relative block w-full cursor-pointer overflow-hidden text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                aria-label={`Inspect ${ALHADI_CARGO_PROJECT.name} details and UI gallery`}
              >
                <img
                  src={ALHADI_CARGO_PROJECT.coverImage}
                  alt={`${ALHADI_CARGO_PROJECT.name} mobile app preview`}
                  loading="lazy"
                  width={1024}
                  height={640}
                  className="aspect-[16/10] w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </button>
              <div className="flex flex-1 flex-col p-6">
                <p className="text-xs font-medium text-primary">
                  {ALHADI_CARGO_PROJECT.shortCategory}
                </p>
                <h3 className="mt-1 font-display text-lg font-semibold">
                  {ALHADI_CARGO_PROJECT.name}
                </h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">
                  {ALHADI_CARGO_PROJECT.cardDescription}
                </p>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {ALHADI_CARGO_PROJECT.cardTech.map((t) => (
                    <li
                      key={t}
                      className="rounded-full bg-accent px-3 py-1 text-xs font-medium text-accent-foreground"
                    >
                      {t}
                    </li>
                  ))}
                  <li>
                    <button
                      type="button"
                      onClick={() => setAlhadiOpen(true)}
                      className="cursor-pointer rounded-full border border-border px-3 py-1 text-xs font-medium text-muted-foreground transition-colors hover:bg-accent hover:text-accent-foreground"
                    >
                      +{ALHADI_CARGO_PROJECT.techStack.length - ALHADI_CARGO_PROJECT.cardTech.length} more
                    </button>
                  </li>
                </ul>
                <div className="mt-5 flex gap-2">
                  <a
                    href={ALHADI_CARGO_PROJECT.githubUrl}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl border border-border px-3 py-2 text-xs font-semibold transition-colors hover:bg-accent"
                  >
                    <Github className="h-4 w-4" /> GitHub
                  </a>
                  <button
                    type="button"
                    onClick={() => setAlhadiOpen(true)}
                    className="brand-gradient inline-flex flex-1 cursor-pointer items-center justify-center gap-2 rounded-xl px-3 py-2 text-xs font-semibold text-primary-foreground transition-opacity hover:opacity-95"
                  >
                    <Eye className="h-4 w-4" /> View Details
                  </button>
                </div>
              </div>
            </article>
          </Reveal>

          {PROJECTS.map((p, i) => (
            <Reveal key={p.name} delay={(i + 1) * 90}>
              <article className="glass lift group flex h-full flex-col overflow-hidden rounded-3xl">
                <div className="overflow-hidden">
                  <img
                    src={p.image}
                    alt={`${p.name} mobile app preview`}
                    loading="lazy"
                    width={1024}
                    height={640}
                    className="aspect-[16/10] w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <h3 className="font-display text-lg font-semibold">{p.name}</h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">
                    {p.description}
                  </p>
                  <ul className="mt-4 flex flex-wrap gap-2">
                    {p.tech.map((t) => (
                      <li
                        key={t}
                        className="rounded-full bg-accent px-3 py-1 text-xs font-medium text-accent-foreground"
                      >
                        {t}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-5 flex gap-2">
                    <a
                      href={CONTACT.github}
                      target="_blank"
                      rel="noreferrer noopener"
                      className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl border border-border px-3 py-2 text-xs font-semibold transition-colors hover:bg-accent"
                    >
                      <Github className="h-4 w-4" /> GitHub
                    </a>
                    <a
                      href={CONTACT.github}
                      target="_blank"
                      rel="noreferrer noopener"
                      className="brand-gradient inline-flex flex-1 items-center justify-center gap-2 rounded-xl px-3 py-2 text-xs font-semibold text-primary-foreground"
                    >
                      <ExternalLink className="h-4 w-4" /> Live Demo
                    </a>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>

      <AlhadiProjectModal open={alhadiOpen} onOpenChange={setAlhadiOpen} />
    </section>
  );
}
