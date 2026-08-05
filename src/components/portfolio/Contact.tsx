import { useEffect, useState, type FormEvent } from "react";
import {
  Briefcase,
  Download,
  Github,
  Linkedin,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
} from "lucide-react";
import { z } from "zod";
import { toast } from "sonner";
import emailjs from "@emailjs/browser";
import { Reveal } from "./Reveal";
import { CONTACT, RESUME_URL } from "./data";

const schema = z.object({
  name: z.string().trim().min(2, "Please enter your name").max(100, "Name is too long"),
  email: z.string().trim().email("Enter a valid email address").max(255, "Email is too long"),
  subject: z.string().trim().min(3, "Add a short subject").max(120, "Subject is too long"),
  message: z.string().trim().min(10, "Tell me a bit more (10+ characters)").max(1000, "Message is too long"),
});

type Errors = Partial<Record<keyof z.infer<typeof schema>, string>>;

const CARDS = [
  { icon: Phone, label: "Phone", value: CONTACT.phone, href: CONTACT.phoneHref },
  { icon: Mail, label: "Email", value: CONTACT.email, href: `mailto:${CONTACT.email}` },
  { icon: Github, label: "GitHub", value: CONTACT.githubLabel, href: CONTACT.github },
  { icon: Linkedin, label: "LinkedIn", value: CONTACT.linkedinLabel, href: CONTACT.linkedin },
  { icon: MapPin, label: "Location", value: CONTACT.location, href: undefined },
];

// Move credentials to environment variables (recommended) with a fallback.
const SERVICE_ID = "service_cym5x4h";
const TEMPLATE_ID = "template_4nrd2yq";
const PUBLIC_KEY = "jPzz923wsWWbrdkwC";

export function Contact() {
  const [errors, setErrors] = useState<Errors>({});
  const [isSending, setIsSending] = useState(false);

  // Initialize EmailJS once when the component mounts.
  // Some environments/versions require this explicit init call
  // in addition to (or instead of) passing the public key to send().
  useEffect(() => {
    emailjs.init({ publicKey: PUBLIC_KEY });
  }, []);

  const onSubmit = (e: React.SyntheticEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form));
    const result = schema.safeParse(data);

    if (!result.success) {
      const next: Errors = {};
      result.error.issues.forEach((i) => {
        const key = i.path[0] as keyof Errors;
        if (!next[key]) next[key] = i.message;
      });
      setErrors(next);
      toast.error("Please fix the highlighted fields.");
      return;
    }

    setErrors({});
    setIsSending(true);

    const { subject, name, message, email } = result.data;

    // IMPORTANT: These key names must exactly match the variables
    // used inside your EmailJS template (e.g. {{name}}, {{email}}, etc.)
    // Go to EmailJS Dashboard -> Email Templates -> your template
    // and confirm the variable names match these keys.
    const templateParams = {
      name,
      email,
      subject,
      message,
    };

    emailjs
      .send(SERVICE_ID, TEMPLATE_ID, templateParams, { publicKey: PUBLIC_KEY })
      .then(
        () => {
          toast.success("Message sent successfully!");
          form.reset();
        },
        (error) => {
          // Log full error object so the real cause is visible in DevTools console.
          console.error("EmailJS Error:", error);

          // Surface the actual reason EmailJS returned, instead of a generic message.
          const reason =
            error?.text || error?.message || "Unknown error. Check console for details.";
          toast.error(`Failed to send message: ${reason}`);
        }
      )
      .finally(() => {
        setIsSending(false);
      });
  };

  const field =
    "mt-1.5 w-full rounded-xl border border-input bg-background px-4 py-3 text-sm outline-none transition-shadow focus:ring-2 focus:ring-ring";

  return (
    <section id="contact" className="hero-glow relative py-24">
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
        <Reveal>
          <p className="font-display text-sm font-semibold tracking-widest text-primary uppercase">
            Contact
          </p>
          <h2 className="mt-3 max-w-2xl text-3xl font-bold sm:text-4xl">
            Let's build your next mobile app
          </h2>
        </Reveal>

        <div className="mt-10 grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
          <Reveal delay={80}>
            <div className="grid h-full content-start gap-3">
              {CARDS.map(({ icon: Icon, label, value, href }) => {
                const inner = (
                  <div className="glass lift grid grid-cols-[auto_minmax(0,1fr)] items-center gap-4 rounded-2xl p-4">
                    <span className="brand-gradient grid h-10 w-10 shrink-0 place-items-center rounded-xl text-primary-foreground">
                      <Icon className="h-4 w-4" />
                    </span>
                    <span className="min-w-0">
                      <span className="block text-xs text-muted-foreground">{label}</span>
                      <span className="block truncate text-sm font-medium">{value}</span>
                    </span>
                  </div>
                );
                return href ? (
                  <a key={label} href={href} target="_blank" rel="noreferrer noopener">
                    {inner}
                  </a>
                ) : (
                  <div key={label}>{inner}</div>
                );
              })}

              <div className="mt-2 grid grid-cols-2 gap-3">
                <a
                  href={RESUME_URL}
                  target="_blank"
                  rel="noreferrer noopener"
                  download
                  className="glass lift inline-flex items-center justify-center gap-2 rounded-xl px-4 py-3 text-xs font-semibold"
                >
                  <Download className="h-4 w-4" /> CV
                </a>
                <a
                  href={`https://mail.google.com/mail/?view=cm&fs=1&to=${CONTACT.email}&su=Hiring%20Inquiry&body=`}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="brand-gradient lift inline-flex items-center justify-center gap-2 rounded-xl px-4 py-3 text-xs font-semibold text-primary-foreground"
                >
                  <Briefcase className="h-4 w-4" /> Hire Me
                </a>
                <a
                  href={CONTACT.whatsapp}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-border px-4 py-3 text-xs font-semibold transition-colors hover:bg-accent"
                >
                  <MessageCircle className="h-4 w-4" /> WhatsApp
                </a>
                <a
                  href={`https://mail.google.com/mail/?view=cm&fs=1&to=${CONTACT.email}&su=&body=`}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-border px-4 py-3 text-xs font-semibold transition-colors hover:bg-accent"
                >
                  <Mail className="h-4 w-4" /> Email Me
                </a>
              </div>
            </div>
          </Reveal>

          <Reveal delay={160}>
            <form onSubmit={onSubmit} noValidate className="glass rounded-3xl p-7">
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="name" className="text-xs font-medium text-muted-foreground">
                    Name
                  </label>
                  <input id="name" name="name" maxLength={100} className={field} placeholder="Your name" />
                  {errors.name && <p className="mt-1 text-xs text-destructive">{errors.name}</p>}
                </div>
                <div>
                  <label htmlFor="email" className="text-xs font-medium text-muted-foreground">
                    Email
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    maxLength={255}
                    className={field}
                    placeholder="you@company.com"
                  />
                  {errors.email && <p className="mt-1 text-xs text-destructive">{errors.email}</p>}
                </div>
              </div>

              <div className="mt-5">
                <label htmlFor="subject" className="text-xs font-medium text-muted-foreground">
                  Subject
                </label>
                <input
                  id="subject"
                  name="subject"
                  maxLength={120}
                  className={field}
                  placeholder="Project, role, or collaboration"
                />
                {errors.subject && <p className="mt-1 text-xs text-destructive">{errors.subject}</p>}
              </div>

              <div className="mt-5">
                <label htmlFor="message" className="text-xs font-medium text-muted-foreground">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={5}
                  maxLength={1000}
                  className={field}
                  placeholder="Tell me about your app idea…"
                />
                {errors.message && <p className="mt-1 text-xs text-destructive">{errors.message}</p>}
              </div>

              <button
                type="submit"
                disabled={isSending}
                className="brand-gradient lift mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold text-primary-foreground disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isSending ? "Sending..." : "Send Message"} <Send className="h-4 w-4" />
              </button>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}























// import { useState, type FormEvent } from "react";
// import {
//   Briefcase,
//   Download,
//   Github,
//   Linkedin,
//   Mail,
//   MapPin,
//   MessageCircle,
//   Phone,
//   Send,
// } from "lucide-react";
// import { z } from "zod";
// import { toast } from "sonner";
// import emailjs from "@emailjs/browser";
// import { Reveal } from "./Reveal";
// import { CONTACT, RESUME_URL } from "./data";

// const schema = z.object({
//   name: z.string().trim().min(2, "Please enter your name").max(100, "Name is too long"),
//   email: z.string().trim().email("Enter a valid email address").max(255, "Email is too long"),
//   subject: z.string().trim().min(3, "Add a short subject").max(120, "Subject is too long"),
//   message: z.string().trim().min(10, "Tell me a bit more (10+ characters)").max(1000, "Message is too long"),
// });

// type Errors = Partial<Record<keyof z.infer<typeof schema>, string>>;

// const CARDS = [
//   { icon: Phone, label: "Phone", value: CONTACT.phone, href: CONTACT.phoneHref },
//   { icon: Mail, label: "Email", value: CONTACT.email, href: `mailto:${CONTACT.email}` },
//   { icon: Github, label: "GitHub", value: CONTACT.githubLabel, href: CONTACT.github },
//   { icon: Linkedin, label: "LinkedIn", value: CONTACT.linkedinLabel, href: CONTACT.linkedin },
//   { icon: MapPin, label: "Location", value: CONTACT.location, href: undefined },
// ];

// export function Contact() {
//   const [errors, setErrors] = useState<Errors>({});
//   const [isSending, setIsSending] = useState(false);

//   const onSubmit = (e: React.SyntheticEvent<HTMLFormElement>) => {
//     e.preventDefault();
//     const form = e.currentTarget;
//     const data = Object.fromEntries(new FormData(form));
//     const result = schema.safeParse(data);

//     if (!result.success) {
//       const next: Errors = {};
//       result.error.issues.forEach((i) => {
//         const key = i.path[0] as keyof Errors;
//         if (!next[key]) next[key] = i.message;
//       });
//       setErrors(next);
//       toast.error("Please fix the highlighted fields.");
//       return;
//     }

//     setErrors({});
//     setIsSending(true);

//     const { subject, name, message, email } = result.data;

//     // Use environment variables or fallback values.
//     // Make sure to replace credentials in .env or here directly.
//     const serviceId = "service_zr4r2xd";
//     const templateId = "template_tt3t1tq";
//     const publicKey = "jPzz923wsWWbrdkwC";

//     const templateParams = {
//       name: name,
//       email: email,
//       subject: subject,
//       message: message,
//     };

//     emailjs
//       .send(serviceId, templateId, templateParams, publicKey)
//       .then(
//         () => {
//           toast.success("Message sent successfully!");
//           form.reset();
//         },
//         (error) => {
//           console.error("EmailJS Error:", error);
//           toast.error("Failed to send message. Please verify your EmailJS keys.");
//         }
//       )
//       .finally(() => {
//         setIsSending(false);
//       });
//   };

//   const field =
//     "mt-1.5 w-full rounded-xl border border-input bg-background px-4 py-3 text-sm outline-none transition-shadow focus:ring-2 focus:ring-ring";

//   return (
//     <section id="contact" className="hero-glow relative py-24">
//       <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
//         <Reveal>
//           <p className="font-display text-sm font-semibold tracking-widest text-primary uppercase">
//             Contact
//           </p>
//           <h2 className="mt-3 max-w-2xl text-3xl font-bold sm:text-4xl">
//             Let's build your next mobile app
//           </h2>
//         </Reveal>

//         <div className="mt-10 grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
//           <Reveal delay={80}>
//             <div className="grid h-full content-start gap-3">
//               {CARDS.map(({ icon: Icon, label, value, href }) => {
//                 const inner = (
//                   <div className="glass lift grid grid-cols-[auto_minmax(0,1fr)] items-center gap-4 rounded-2xl p-4">
//                     <span className="brand-gradient grid h-10 w-10 shrink-0 place-items-center rounded-xl text-primary-foreground">
//                       <Icon className="h-4 w-4" />
//                     </span>
//                     <span className="min-w-0">
//                       <span className="block text-xs text-muted-foreground">{label}</span>
//                       <span className="block truncate text-sm font-medium">{value}</span>
//                     </span>
//                   </div>
//                 );
//                 return href ? (
//                   <a key={label} href={href} target="_blank" rel="noreferrer noopener">
//                     {inner}
//                   </a>
//                 ) : (
//                   <div key={label}>{inner}</div>
//                 );
//               })}

//               <div className="mt-2 grid grid-cols-2 gap-3">
//                 <a
//                   href={RESUME_URL}
//                   target="_blank"
//                   rel="noreferrer noopener"
//                   download
//                   className="glass lift inline-flex items-center justify-center gap-2 rounded-xl px-4 py-3 text-xs font-semibold"
//                 >
//                   <Download className="h-4 w-4" /> CV
//                 </a>
//                 <a
//                   href={`https://mail.google.com/mail/?view=cm&fs=1&to=${CONTACT.email}&su=Hiring%20Inquiry&body=`}
//                   target="_blank"
//                   rel="noreferrer noopener"
//                   className="brand-gradient lift inline-flex items-center justify-center gap-2 rounded-xl px-4 py-3 text-xs font-semibold text-primary-foreground"
//                 >
//                   <Briefcase className="h-4 w-4" /> Hire Me
//                 </a>
//                 <a
//                   href={CONTACT.whatsapp}
//                   target="_blank"
//                   rel="noreferrer noopener"
//                   className="inline-flex items-center justify-center gap-2 rounded-xl border border-border px-4 py-3 text-xs font-semibold transition-colors hover:bg-accent"
//                 >
//                   <MessageCircle className="h-4 w-4" /> WhatsApp
//                 </a>
//                 <a
//                   href={`https://mail.google.com/mail/?view=cm&fs=1&to=${CONTACT.email}&su=&body=`}
//                   target="_blank"
//                   rel="noreferrer noopener"
//                   className="inline-flex items-center justify-center gap-2 rounded-xl border border-border px-4 py-3 text-xs font-semibold transition-colors hover:bg-accent"
//                 >
//                   <Mail className="h-4 w-4" /> Email Me
//                 </a>
//               </div>
//             </div>
//           </Reveal>

//           <Reveal delay={160}>
//             <form onSubmit={onSubmit} noValidate className="glass rounded-3xl p-7">
//               <div className="grid gap-5 sm:grid-cols-2">
//                 <div>
//                   <label htmlFor="name" className="text-xs font-medium text-muted-foreground">
//                     Name
//                   </label>
//                   <input id="name" name="name" maxLength={100} className={field} placeholder="Your name" />
//                   {errors.name && <p className="mt-1 text-xs text-destructive">{errors.name}</p>}
//                 </div>
//                 <div>
//                   <label htmlFor="email" className="text-xs font-medium text-muted-foreground">
//                     Email
//                   </label>
//                   <input
//                     id="email"
//                     name="email"
//                     type="email"
//                     maxLength={255}
//                     className={field}
//                     placeholder="you@company.com"
//                   />
//                   {errors.email && <p className="mt-1 text-xs text-destructive">{errors.email}</p>}
//                 </div>
//               </div>

//               <div className="mt-5">
//                 <label htmlFor="subject" className="text-xs font-medium text-muted-foreground">
//                   Subject
//                 </label>
//                 <input
//                   id="subject"
//                   name="subject"
//                   maxLength={120}
//                   className={field}
//                   placeholder="Project, role, or collaboration"
//                 />
//                 {errors.subject && <p className="mt-1 text-xs text-destructive">{errors.subject}</p>}
//               </div>

//               <div className="mt-5">
//                 <label htmlFor="message" className="text-xs font-medium text-muted-foreground">
//                   Message
//                 </label>
//                 <textarea
//                   id="message"
//                   name="message"
//                   rows={5}
//                   maxLength={1000}
//                   className={field}
//                   placeholder="Tell me about your app idea…"
//                 />
//                 {errors.message && <p className="mt-1 text-xs text-destructive">{errors.message}</p>}
//               </div>

//               <button
//                 type="submit"
//                 disabled={isSending}
//                 className="brand-gradient lift mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold text-primary-foreground disabled:opacity-50 disabled:cursor-not-allowed"
//               >
//                 {isSending ? "Sending..." : "Send Message"} <Send className="h-4 w-4" />
//               </button>
//             </form>
//           </Reveal>
//         </div>
//       </div>
//     </section>
//   );
// }







