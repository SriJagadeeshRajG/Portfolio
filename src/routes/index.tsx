import { createFileRoute } from "@tanstack/react-router";
import { LazyMotion, MotionConfig, domAnimation } from "framer-motion";
import { Nav } from "@/components/portfolio/Nav";
import { Hero } from "@/components/portfolio/Hero";
import { About } from "@/components/portfolio/About";
import { Skills } from "@/components/portfolio/Skills";
import { Projects } from "@/components/portfolio/Projects";
import { Education } from "@/components/portfolio/Education";
import { Certifications } from "@/components/portfolio/Certifications";
import { Contact } from "@/components/portfolio/Contact";

const TITLE = "Sri Jagadeesh Raj G — Software Engineering Student";
const DESCRIPTION =
  "Portfolio of Sri Jagadeesh Raj G, Integrated M.Tech Software Engineering student at VIT-AP University — full stack projects, skills, education and certifications.";

const PERSON_JSON_LD = JSON.stringify({
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Sri Jagadeesh Raj G",
  jobTitle: "Software Engineering Student",
  alumniOf: "VIT-AP University",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Vellore",
    addressRegion: "Tamil Nadu",
    addressCountry: "IN",
  },
}).replace(/</g, "\\u003c");

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "profile" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: TITLE },
      { name: "twitter:description", content: DESCRIPTION },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <MotionConfig reducedMotion="user">
      <LazyMotion features={domAnimation} strict>
        <Nav />
        <main id="main-content" tabIndex={-1}>
          <Hero />
          <About />
          <Skills />
          <Projects />
          <Education />
          <Certifications />
          <Contact />
        </main>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: PERSON_JSON_LD }}
        />
      </LazyMotion>
    </MotionConfig>
  );
}
