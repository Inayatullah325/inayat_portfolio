import { Layers, Rocket, Sparkles } from "lucide-react";
import { Reveal } from "./Reveal";
import { useReveal } from "./use-reveal";

type Skill = { name: string; level: number };

const GROUPS: { title: string; icon: typeof Layers; blurb: string; skills: Skill[] }[] = [
  {
    title: "Easily Adaptable",
    icon: Layers,
    blurb: "Everyday tools I reach for without thinking.",
    skills: [
      { name: "Flutter", level: 95 },
      { name: "Dart", level: 93 },
      { name: "Firebase", level: 88 },
      { name: "Git", level: 86 },
      { name: "GitHub", level: 88 },
      { name: "REST API", level: 90 },
      { name: "Responsive UI", level: 92 },
    ],
  },
  {
    title: "Intermediate",
    icon: Rocket,
    blurb: "State, storage, and data layers in production apps.",
    skills: [
      { name: "Provider", level: 88 },
      { name: "Riverpod", level: 80 },
      { name: "GetX", level: 82 },
      { name: "Hive", level: 78 },
      { name: "SQLite", level: 84 },
      { name: "JSON", level: 90 },
      { name: "API Integration", level: 89 },
    ],
  },
  {
    title: "High-End",
    icon: Sparkles,
    blurb: "Architecture, performance, and AI-powered experiences.",
    skills: [
      { name: "Flutter Architecture", level: 86 },
      { name: "Performance Optimization", level: 82 },
      { name: "State Management", level: 90 },
      { name: "Clean Code", level: 88 },
      { name: "MVVM", level: 84 },
      { name: "Cloud Firestore", level: 87 },
      { name: "Authentication", level: 86 },
      { name: "Push Notifications", level: 80 },
      { name: "Generative AI", level: 72 },
      { name: "Prompt Engineering", level: 78 },
    ],
  },
];

function SkillBar({ skill, delay }: { skill: Skill; delay: number }) {
  const { ref, visible } = useReveal<HTMLLIElement>(0.2);
  return (
    <li ref={ref}>
      <div className="flex items-center justify-between text-xs">
        <span className="font-medium">{skill.name}</span>
        <span className="text-muted-foreground">{skill.level}%</span>
      </div>
      <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-muted">
        <div
          className="brand-gradient h-full rounded-full transition-[width] duration-1000 ease-out"
          style={{ width: visible ? `${skill.level}%` : "0%", transitionDelay: `${delay}ms` }}
        />
      </div>
    </li>
  );
}

export function Skills() {
  return (
    <section id="skills" className="hero-glow relative py-24">
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
        <Reveal>
          <p className="font-display text-sm font-semibold tracking-widest text-primary uppercase">
            Skills
          </p>
          <h2 className="mt-3 max-w-2xl text-3xl font-bold sm:text-4xl">
            A toolkit built around shipping quality mobile products
          </h2>
        </Reveal>

        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {GROUPS.map((g, gi) => (
            <Reveal key={g.title} delay={gi * 100}>
              <article className="glass lift h-full rounded-3xl p-7">
                <div className="flex items-center gap-3">
                  <span className="brand-gradient grid h-10 w-10 shrink-0 place-items-center rounded-xl text-primary-foreground">
                    <g.icon className="h-5 w-5" />
                  </span>
                  <div className="min-w-0">
                    <h3 className="truncate font-display text-lg font-semibold">{g.title}</h3>
                    <p className="truncate text-xs text-muted-foreground">{g.blurb}</p>
                  </div>
                </div>
                <ul className="mt-6 grid gap-4">
                  {g.skills.map((s, i) => (
                    <SkillBar key={s.name} skill={s} delay={i * 70} />
                  ))}
                </ul>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
