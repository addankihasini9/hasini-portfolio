import { motion } from 'framer-motion';
import { ArrowDownRight, ArrowUpRight, Download, Mail } from 'lucide-react';
import portrait from '@/assets/hasini-portrait-enhanced.png';
import { resumeUrl, socialLinks } from '@/data/portfolio';
import { Button } from '@/components/ui/button';

export const Hero = () => {
  const hasResume = Boolean(resumeUrl.trim());

  return (
    <section id="home" className="relative isolate flex min-h-[min(100svh,860px)] items-end overflow-hidden border-b border-border bg-background pt-28 max-md:min-h-[640px] max-md:pt-56">
      <img
        src={portrait}
        alt="Portrait of Hasini Addanki"
        fetchPriority="high"
        className="hero-portrait absolute inset-y-0 right-0 h-full w-[68%] object-cover object-[center_22%] max-md:inset-x-0 max-md:top-0 max-md:h-[60%] max-md:w-full max-md:object-[center_18%]"
      />
      <div className="hero-image-shade absolute inset-0 pointer-events-none" />
      <div className="absolute inset-x-0 top-0 h-px bg-border" />
      <div className="relative z-10 mx-auto flex w-full max-w-[1500px] flex-col px-6 pb-10 md:px-12 md:pb-16 lg:px-20">
        <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }} className="max-w-[760px]">
          <div className="mb-4 flex items-center gap-3 text-xs font-semibold uppercase text-primary md:mb-7">
            <span className="h-px w-8 bg-primary" /> AI &amp; DATA SCIENCE DEVELOPER
          </div>
          <h1 className="font-display text-[clamp(3rem,6.6vw,7.5rem)] leading-[.98] font-medium text-foreground">
            Hasini<br />Addanki<span className="text-primary">.</span>
          </h1>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-foreground/95 md:mt-8 md:text-xl">
            I turn ideas into intelligent, useful products — across AI, data science, and the web.
          </p>
          <p className="mt-3 max-w-xl text-sm leading-relaxed text-muted-foreground md:text-base">
            I'm Hasini Addanki, a 3rd-year B.Tech student in Artificial Intelligence and Data Science (AIDS) at KIET. Team leader and SmartCity Lab member building toward real-world impact.
          </p>
          <div className="mt-7 flex flex-wrap items-center gap-3 md:mt-10">
            <Button asChild size="lg" className="min-h-[48px] px-6 font-semibold">
              <a href="#projects">View Projects <ArrowUpRight aria-hidden="true" /></a>
            </Button>
            <Button asChild size="lg" variant="outline" className="min-h-[48px] border-foreground/30 bg-background/60 px-6 font-semibold backdrop-blur-sm hover:bg-secondary">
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
        </motion.div>
        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-foreground/20 pt-5 md:mt-14 md:pt-6">
          <p className="text-xs font-medium uppercase text-muted-foreground">Selected work <span className="mx-2 text-primary">/</span> AI · DATA · WEB</p>
          <div className="flex items-center gap-2 sm:gap-4">
            <a className="inline-flex min-h-[44px] items-center px-2 text-xs font-semibold uppercase text-foreground/90 transition-colors hover:text-primary" href={socialLinks.github} target="_blank" rel="noreferrer">GitHub</a>
            <a className="inline-flex min-h-[44px] items-center px-2 text-xs font-semibold uppercase text-foreground/90 transition-colors hover:text-primary" href={socialLinks.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
            <a className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center text-foreground/90 transition-colors hover:text-primary" href="#contact" aria-label="Contact"><Mail size={19} /></a>
          </div>
        </div>
      </div>
    </section>
  );
};