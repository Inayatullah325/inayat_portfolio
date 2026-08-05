import { GraduationCap, MapPin, Sparkles } from "lucide-react";
import { Reveal } from "./Reveal";
import { useReveal } from "./use-reveal";
import { useEffect, useState } from "react";

function Counter({ to, suffix = "", decimals = 0 }: { to: number; suffix?: string; decimals?: number }) {
  const { ref, visible } = useReveal<HTMLSpanElement>();
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!visible) return;
    let frame = 0;
    const total = 60;
    const id = setInterval(() => {
      frame += 1;
      const p = 1 - Math.pow(1 - frame / total, 3);
      setValue(to * p);
      if (frame >= total) clearInterval(id);
    }, 16);
    return () => clearInterval(id);
  }, [visible, to]);

  return (
    <span ref={ref} className="font-display text-3xl font-bold sm:text-4xl">
      <span className="gradient-text">
        {value.toFixed(decimals)}
        {suffix}
      </span>
    </span>
  );
}

const STATS = [
  { to: 3.04, decimals: 2, suffix: "", label: "CGPA / 4.00" },
  { to: 5, decimals: 0, suffix: "+", label: "Shipped projects" },
  { to: 20, decimals: 0, suffix: "+", label: "Tools & skills" },
  { to: 1, decimals: 0, suffix: "", label: "Years coding" },
];

export function About() {
  return (
    <section id="about" className="relative py-24">
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
        <Reveal>
          <p className="font-display text-sm font-semibold tracking-widest text-primary uppercase">
            About me
          </p>
          <h2 className="mt-3 max-w-2xl text-3xl font-bold sm:text-4xl">
            Turning product ideas into polished Flutter apps
          </h2>
        </Reveal>

        <div className="mt-10 grid gap-6 lg:grid-cols-[1.4fr_1fr]">
          <Reveal delay={80}>
            <article className="glass lift h-full rounded-3xl p-7">
              <p className="leading-relaxed text-muted-foreground">
                I'm Inayat Ullah, a BS Computer Science graduate from the University of Chitral
                (Session 2019–2023, CGPA 3.04/4.00). Originally from Chitral Lower and now based in
                Peshawar, Pakistan, I'm a passionate Flutter developer focused on crafting mobile
                products that feel fast, reliable, and genuinely pleasant to use.
              </p>
              <p className="mt-4 leading-relaxed text-muted-foreground">
                My day-to-day work spans Firebase, REST APIs, SQLite, Hive, and state management
                with Provider, Riverpod, and GetX — always with clean architecture and maintainable
                code at the center. Right now I'm deepening my expertise in Generative AI and
                AI-powered mobile applications, because I love building scalable, user-friendly apps
                that solve real problems.
              </p>

              <ul className="mt-6 grid gap-3 sm:grid-cols-3">
                {[
                  { icon: GraduationCap, title: "BS Computer Science", sub: "University of Chitral" },
                  { icon: MapPin, title: "Peshawar, Pakistan", sub: "From Chitral Lower" },
                  { icon: Sparkles, title: "Generative AI", sub: "Currently learning" },
                ].map(({ icon: Icon, title, sub }) => (
                  <li key={title} className="rounded-2xl border border-border p-4">
                    <Icon className="h-5 w-5 text-primary" />
                    <p className="mt-3 font-display text-sm font-semibold">{title}</p>
                    <p className="text-xs text-muted-foreground">{sub}</p>
                  </li>
                ))}
              </ul>
            </article>
          </Reveal>

          <Reveal delay={160}>
            <div className="grid h-full grid-cols-2 gap-4">
              {STATS.map((s) => (
                <div
                  key={s.label}
                  className="glass lift grid place-items-center rounded-3xl p-6 text-center"
                >
                  <Counter to={s.to} suffix={s.suffix} decimals={s.decimals} />
                  <p className="mt-2 text-xs text-muted-foreground">{s.label}</p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
