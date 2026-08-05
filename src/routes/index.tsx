import { createFileRoute } from "@tanstack/react-router";
import { Navbar } from "@/components/portfolio/Navbar";
import { Hero } from "@/components/portfolio/Hero";
import { About } from "@/components/portfolio/About";
import { Skills } from "@/components/portfolio/Skills";
import { Projects } from "@/components/portfolio/Projects";
import { Contact } from "@/components/portfolio/Contact";
import { Footer } from "@/components/portfolio/Footer";
import { BackToTop } from "@/components/portfolio/BackToTop";
import { Loader } from "@/components/portfolio/Loader";

const TITLE = "Inayat Ullah — Flutter Mobile App Developer";
const DESCRIPTION =
  "Portfolio of Inayat Ullah, a Flutter mobile application developer in Peshawar, Pakistan, building fast, scalable apps with Firebase, REST APIs and clean architecture.";

export const Route = createFileRoute("/")({
  component: Index,
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Person",
          name: "Inayat Ullah",
          jobTitle: "Flutter Mobile Application Developer",
          email: "mailto:inaytakhn@gmail.com",
          telephone: "+92 340 8285176",
          address: { "@type": "PostalAddress", addressLocality: "Peshawar", addressCountry: "PK" },
          alumniOf: "University of Chitral",
          sameAs: [
            "https://github.com/Inayatullah325",
            "https://linkedin.com/in/inayat-ullah-11494929b",
          ],
        }),
      },
    ],
  }),
});

function Index() {
  return (
    <div className="min-h-screen">
      <Loader />
      <Navbar />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Contact />
      </main>
      <Footer />
      <BackToTop />
    </div>
  );
}
