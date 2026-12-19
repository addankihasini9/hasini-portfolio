import { motion, useReducedMotion } from 'framer-motion';
import { ArrowDownRight, ArrowUpRight, Download, Mail } from 'lucide-react';
import portrait from '@/assets/hasini-portrait-enhanced.png';
import { resumeUrl, socialLinks } from '@/data/portfolio';
import { Button } from '@/components/ui/button';

const proofChips = [
  { label: '19 Projects', warm: false },
  { label: 'SmartCity Lab', warm: true },
  { label: 'AI - IoT - Data', warm: false },
];

export const Hero = () => {
  const hasResume = Boolean(resumeUrl.trim());
  const prefersReducedMotion = useReducedMotion();

  return (
    <section id="home" className="relative isolate flex min-h-[min(100svh,860px)] items-end overflow-hidden border-b border-border bg-background pt-28 max-md:min-h-[640px] max-md:pt-52">
      <div className="hero-mint-glow absolute inset-0 pointer-events-none" aria-hidden="true" />
      <img
        src={portrait}
        alt="Portrait of Hasini Addanki"
        fetchPriority="high"
        className="hero-portrait absolute inset-y-0 right-0 h-full w-[68%] object-cover object-[center_22%] max-md:inset-x-0 max-md:top-0 max-md:h-[58%] max-md:w-full max-md:object-[center_18%]"
      />
      <div className="hero-image-shade absolute inset-0 pointer-events-none" aria-hidden="true" />
      <div className="absolute inset-x-0 top-0 h-px bg-border" />
      <div className="relative z-10 mx-auto flex w-full max-w-[1500px] flex-col px-6 pb-10 md:px-12 md:pb-16 lg:px-20">
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-[760px]"
        >
          <div className="mb-4 flex items-center gap-3 text-xs font-semibold uppercase tracking-wider text-primary md:mb-7">
            <span className="h-px w-8 bg-primary" /> AI &amp; DATA SCIENCE DEVELOPER
          </div>
          <h1 className="font-display text-[clamp(3rem,6.6vw,7.5rem)] leading-[.98] font-medium text-foreground">
            Hasini<br />Addanki<span className="text-accent">.</span>
          </h1>
          <p className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-primary md:mt-6 md:text-base">
            <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-accent" aria-hidden="true" />
            Part-time AI Software Engineer at Dream Team Services
          </p>
          <p className="mt-4 max-w-xl text-base leading-relaxed text-foreground md:mt-6 md:text-xl">
            I turn ideas into intelligent, useful products — across AI, data science, and the web.
          </p>
          <p className="mt-3 max-w-xl text-sm leading-relaxed text-muted-foreground md:text-base">
            I'm Hasini Addanki, a 3rd-year B.Tech student in Artificial Intelligence and Data Science (AIDS) at KIET. Team leader and SmartCity Lab member building toward real-world impact.
          </p>
          <div className="mt-7 flex flex-wrap items-center gap-3 md:mt-10">
            <Button asChild size="lg" className="min-h-[48px] px-6 font-semibold">
              <a href="#projects">View Projects <ArrowUpRight aria-hidden="true" /></a>
            </Button>
            <Button asChild size="lg" variant="outline" className="min-h-[48px] border-foreground/35 bg-background/70 px-6 font-semibold text-foreground backdrop-blur-sm hover:bg-secondary">
              <a href="#contact">Contact Me <ArrowDownRight aria-hidden="true" /></a>
            </Button>
            {hasResume && (
              <Button asChild size="lg" variant="secondary" className="min-h-[48px] px-6 font-semibold">
                <a href={resumeUrl} download target="_blank" rel="noreferrer">
                  Download Resume <Download aria-hidden="true" />
                </a>
              </Button>
            )}
          </div>

          <div className="mt-5 flex flex-wrap items-center gap-2.5" aria-label="Highlights">
            {proofChips.map((chip) => (
              <span
                key={chip.label}
                className="inline-flex items-center gap-2 rounded-full border border-border bg-card/85 px-3.5 py-1.5 text-xs font-medium text-foreground backdrop-blur-md"
              >
                <span
                  className={`h-1.5 w-1.5 rounded-full ${chip.warm ? 'bg-accent' : 'bg-primary'}`}
                  aria-hidden="true"
                />
                {chip.label}
              </span>
            ))}
          </div>
        </motion.div>

        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-border pt-5 md:mt-12 md:pt-6">
          <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">Selected work <span className="mx-2 text-accent">/</span> AI · DATA · WEB</p>
          <div className="flex items-center gap-2 sm:gap-4">
            <a className="inline-flex min-h-[44px] items-center px-3 text-xs font-semibold uppercase tracking-wider text-foreground transition-colors hover:text-primary" href={socialLinks.github} target="_blank" rel="noreferrer">GitHub</a>
            <a className="inline-flex min-h-[44px] items-center px-3 text-xs font-semibold uppercase tracking-wider text-foreground transition-colors hover:text-primary" href={socialLinks.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
            <a className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center text-foreground transition-colors hover:text-primary" href="#contact" aria-label="Contact"><Mail size={19} /></a>
          </div>
        </div>
      </div>
    </section>
  );
};