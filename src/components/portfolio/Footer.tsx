import { Github, Linkedin, Mail, MessageCircle } from "lucide-react";
import { CONTACT } from "./data";

export function Footer() {
  return (
    <footer className="border-t border-border py-10">
      <div className="mx-auto grid w-full max-w-6xl gap-4 px-4 text-center sm:px-6 md:grid-cols-[minmax(0,1fr)_auto] md:text-left">
        <div className="min-w-0">
          <p className="font-display text-sm font-semibold">
            Designed &amp; Developed by Inayat Ullah
          </p>
          <p className="mt-1 text-xs text-muted-foreground">© 2026 All Rights Reserved.</p>
        </div>
        <ul className="flex items-center justify-center gap-2 md:justify-end">
          {[
            { icon: Github, href: CONTACT.github, label: "GitHub" },
            { icon: Linkedin, href: CONTACT.linkedin, label: "LinkedIn" },
            { icon: Mail, href: `mailto:${CONTACT.email}`, label: "Email" },
            { icon: MessageCircle, href: CONTACT.whatsapp, label: "WhatsApp" },
          ].map(({ icon: Icon, href, label }) => (
            <li key={label}>
              <a
                href={href}
                target="_blank"
                rel="noreferrer noopener"
                aria-label={label}
                className="grid h-10 w-10 place-items-center rounded-xl border border-border text-muted-foreground transition-all hover:-translate-y-1 hover:text-primary"
              >
                <Icon className="h-4 w-4" />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
}
