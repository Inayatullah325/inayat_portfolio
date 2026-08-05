import { useEffect, useState } from "react";
import { ArrowDown, Download, Github, Linkedin, Mail, MessageCircle } from "lucide-react";
import portrait from "@/assets/portrait.png";
import { Reveal } from "./Reveal";
import { CONTACT, RESUME_URL } from "./data";

const ROLES = ["Flutter Developer", "Firebase Developer", "Mobile App Engineer", "AI Enthusiast"];

function Typewriter() {
  const [index, setIndex] = useState(0);
  const [text, setText] = useState("");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const full = ROLES[index] ?? "";
    const done = !deleting && text === full;
    const cleared = deleting && text === "";
    const delay = done ? 1400 : cleared ? 200 : deleting ? 40 : 85;

    const t = setTimeout(() => {
      if (done) return setDeleting(true);
      if (cleared) {
        setDeleting(false);
        return setIndex((i) => (i + 1) % ROLES.length);
      }
      setText(deleting ? full.slice(0, text.length - 1) : full.slice(0, text.length + 1));
    }, delay);
    return () => clearTimeout(t);
  }, [text, deleting, index]);

  return (
    <span className="font-display font-semibold text-primary">
      {text}
      <span className="caret ml-0.5 inline-block">|</span>
    </span>
  );
}

const SOCIALS = [
  { icon: Github, href: CONTACT.github, label: "GitHub" },
  { icon: Linkedin, href: CONTACT.linkedin, label: "LinkedIn" },
  { icon: Mail, href: `https://mail.google.com/mail/?view=cm&fs=1&to=${CONTACT.email}&su=&body=`, label: "Email" },
  { icon: MessageCircle, href: CONTACT.whatsapp, label: "WhatsApp" },
];

export function Hero() {
  return (
    <section id="home" className="hero-glow relative overflow-hidden pt-32 pb-20 sm:pt-40">
      <div className="mx-auto grid w-full max-w-6xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-[1.1fr_0.9fr]">
        <div>
          <Reveal>
            <span className="glass inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-medium text-muted-foreground">
              <span className="h-2 w-2 rounded-full bg-secondary" /> Available for freelance &
              full-time roles
            </span>
          </Reveal>

          <Reveal delay={80}>
            <h1 className="mt-6 text-4xl leading-[1.05] font-bold sm:text-6xl">
              Inayat Ullah
              <span className="mt-2 block text-2xl font-semibold sm:text-3xl">
                <span className="gradient-text">Flutter Mobile Application Developer</span>
              </span>
            </h1>
          </Reveal>

          <Reveal delay={140}>
            <p className="mt-4 text-base sm:text-lg">
              <Typewriter />
            </p>
          </Reveal>

          <Reveal delay={200}>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-muted-foreground">
              I build fast, scalable, and beautiful mobile applications that transform ideas into
              real-world digital experiences.
            </p>
          </Reveal>

          <Reveal delay={260}>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="#projects"
                className="brand-gradient lift inline-flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold text-primary-foreground"
              >
                View My Projects <ArrowDown className="h-4 w-4" />
              </a>
              <a
                href={RESUME_URL}
                target="_blank"
                rel="noreferrer noopener"
                download
                className="glass lift inline-flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold"
              >
                <Download className="h-4 w-4" /> Download CV
              </a>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-xl border border-border px-5 py-3 text-sm font-semibold transition-colors hover:bg-accent"
              >
                Contact Me
              </a>
            </div>
          </Reveal>

          <Reveal delay={320}>
            <ul className="mt-8 flex items-center gap-3">
              {SOCIALS.map(({ icon: Icon, href, label }) => (
                <li key={label}>
                  <a
                    href={href}
                    target="_blank"
                    rel="noreferrer noopener"
                    aria-label={label}
                    className="glass grid h-11 w-11 place-items-center rounded-xl text-muted-foreground transition-all duration-300 hover:-translate-y-1 hover:text-primary"
                  >
                    <Icon className="h-5 w-5" />
                  </a>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>

        <Reveal delay={160} className="relative mx-auto w-full max-w-sm">
          <div className="brand-gradient absolute -inset-4 rounded-[2.5rem] opacity-20 blur-2xl" />
          <div className="glass floaty relative overflow-hidden rounded-[2rem] p-3">
            <img
              src={portrait}
              alt="Portrait of Inayat Ullah, Flutter mobile application developer"
              width={1024}
              height={1280}
              className="w-full rounded-[1.5rem] object-cover"
            />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
