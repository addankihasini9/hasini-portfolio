import { createFileRoute } from '@tanstack/react-router';
import { motion, useSpring, useScroll, MotionConfig } from 'framer-motion';
import { CustomCursor } from '@/components/portfolio/CustomCursor';
import { Navbar } from '@/components/portfolio/Navbar';
import { Hero } from '@/components/portfolio/Hero';
import { Intro } from '@/components/portfolio/Intro';
import { Projects } from '@/components/portfolio/Projects';
import { Experience } from '@/components/portfolio/Experience';
import { About } from '@/components/portfolio/About';
import { Skills } from '@/components/portfolio/Skills';
import { Contact } from '@/components/portfolio/Contact';

export const Route = createFileRoute('/')({
  head: () => ({
    meta: [
      { title: "Hasini Addanki | AI & Data Science Developer" },
      { name: "description", content: "I'm Hasini Addanki, a 3rd-year B.Tech student in Artificial Intelligence and Data Science (AIDS) at KIET, building intelligent systems, data-driven applications and modern web experiences." },
      { property: "og:title", content: "Hasini Addanki | AI & Data Science Developer" },
      { property: "og:description", content: "Portfolio of Hasini Addanki, focused on AI, ML, and Data Science." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: PortfolioIndex,
});

function PortfolioIndex() {
  return (
    <MotionConfig reducedMotion="user">
      <main className="bg-background text-foreground dark min-h-screen selection:bg-primary/30 font-sans antialiased relative overflow-x-clip">
        <motion.div className="fixed top-0 left-0 right-0 h-[2px] bg-primary origin-left z-[60]" style={{ scaleX: useSpring(useScroll().scrollYProgress, { stiffness: 100, damping: 30 }) }} />
        <div className="relative z-10">
          <CustomCursor />
          <Navbar />

          <Hero />
          <Intro />
          <Projects />
          <Experience />
          <About />
          <Skills />
          <Contact />
        </div>
      </main>
    </MotionConfig>
  );
}