import { motion } from 'framer-motion';
import { milestones as staticMilestones } from '@/data/portfolio';
import { useMilestones, useProjects } from '@/lib/projects';

const focusAreas = ['AI', 'Machine Learning', 'Data Science', 'Intelligent Systems'];

export const About = () => {
  const { projects } = useProjects();
  const { milestones } = useMilestones();

  const timelineMilestones = [
    ...milestones,
    ...staticMilestones.filter((item) => !milestones.some((m) => m.id === item.id)),
  ].sort((a, b) => (a.order ?? 999) - (b.order ?? 999));

  const totalProjects = projects.length;
  const yearsOfGrowth = timelineMilestones.filter((m) => m.id.startsWith('year-')).length || 3;

  return (
    <section id="about" className="py-20 md:py-24 relative overflow-x-clip border-y border-border bg-surface-alt scroll-mt-20">
      <div className="mx-auto max-w-[1500px] px-6 md:px-12 lg:px-20 relative z-10">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16 items-start">
          {/* Bio & Real Counters */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-7"
          >
            <p className="text-xs font-semibold text-primary uppercase tracking-[0.25em] mb-4">
              04 <span className="text-accent">/</span> ABOUT ME
            </p>
            <h2 className="font-display text-3xl sm:text-4xl md:text-6xl font-medium tracking-tight mb-8 leading-[1.08]">
              Bridging Human Intuition with <span className="text-primary italic">Artificial Intelligence.</span>
            </h2>

            <div className="space-y-5 text-base sm:text-lg text-muted-foreground leading-relaxed">
              <p>
                I'm Hasini Addanki, a 3rd-year B.Tech student in Artificial Intelligence and Data Science (AIDS) at KIET. I started with the foundational building blocks of the web and have grown into developing complex applications, always striving for professional excellence.
              </p>
              <p>
                Currently, I'm focused on the intersection of <span className="text-foreground font-medium">Data Science and Software Engineering</span>, creating tools that don't just present information but actively assist in decision-making.
              </p>
              <p>
                I've taken on leadership roles as a <span className="text-foreground font-medium">Team Leader</span>, guiding projects with a vision for efficiency and collaboration. As an active member of the <span className="text-foreground font-medium">SmartCity Lab</span>, I specialized in IoT systems—exploring sensor integrations, understanding their electrical connections, and developing logic for how they interact to solve urban challenges.
              </p>
            </div>

            {/* Real static-safe counters (always show true values even without animation) */}
            <div className="mt-10 flex flex-wrap items-center gap-8 border-y border-border py-6">
              <div className="flex flex-col">
                <span className="text-3xl sm:text-4xl font-bold text-foreground tabular-nums">
                  {yearsOfGrowth}
                </span>
                <span className="mt-1 text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                  Years of Growth
                </span>
              </div>
              <div className="w-px h-12 bg-border" aria-hidden="true" />
              <div className="flex flex-col">
                <span className="text-3xl sm:text-4xl font-bold text-foreground tabular-nums">
                  {totalProjects}
                </span>
                <span className="mt-1 text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                  Projects Built
                </span>
              </div>
            </div>
          </motion.div>

          {/* Philosophy & Current Focus */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="lg:col-span-5 space-y-6"
          >
            <div className="glass rounded-3xl p-6 sm:p-8 border border-white/10 relative overflow-hidden">
              <h3 className="text-xl font-bold mb-6 flex items-center gap-3">
                <span className="w-8 h-px bg-primary" />
                Development Philosophy
              </h3>

              <ul className="space-y-5">
                {[
                  { title: 'User-Centric Design', desc: 'Building interfaces that are as intuitive as they are powerful.' },
                  { title: 'Data-Driven Logic', desc: 'Using statistical insights to drive application behavior.' },
                  { title: 'Scalable Architecture', desc: 'Writing clean, maintainable code for long-term growth.' },
                ].map((item) => (
                  <li key={item.title} className="flex gap-4">
                    <div className="w-2 h-2 rounded-full bg-primary mt-2 shrink-0" />
                    <div>
                      <h4 className="font-semibold text-foreground mb-1">{item.title}</h4>
                      <p className="text-sm text-muted-foreground leading-relaxed">{item.desc}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            <div className="glass rounded-3xl p-6 sm:p-8 border border-white/10">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-accent/15 border border-accent/35 mb-4">
                <span className="w-2 h-2 rounded-full bg-accent motion-safe:animate-pulse" />
                <span className="text-xs font-semibold text-accent uppercase tracking-wider">
                  Currently Exploring
                </span>
              </div>
              <p className="text-sm text-muted-foreground leading-relaxed mb-5">
                Continuing to explore AI, Machine Learning, Data Science, and intelligent systems while looking for internship opportunities.
              </p>
              <div className="flex flex-wrap gap-2">
                {focusAreas.map((item) => (
                  <span
                    key={item}
                    className="px-3 py-1.5 rounded-lg bg-secondary border border-border text-xs font-medium text-foreground/90"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        </div>

        {/* Merged 3-Year Progression */}
        <div className="mt-16 pt-14 border-t border-border">
          <div className="mb-10 max-w-2xl">
            <p className="text-xs font-semibold text-primary uppercase tracking-[0.25em] mb-2">
              THREE YEARS OF BUILDING
            </p>
            <h3 className="font-display text-2xl sm:text-3xl font-medium tracking-tight">
              Progression from web foundations to AI &amp; IoT systems.
            </h3>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {timelineMilestones.map((m, idx) => (
              <motion.div
                key={m.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
                className={`glass rounded-2xl p-6 border transition-colors ${
                  m.active
                    ? 'border-primary/40 bg-primary/[0.05]'
                    : 'border-border hover:border-primary/30'
                }`}
              >
                <p className={`text-xs font-bold uppercase tracking-wider mb-2 ${m.active ? 'text-accent' : 'text-primary'}`}>
                  {m.year}
                </p>
                <h4 className="text-xl font-bold mb-3">{m.title}</h4>
                <p className="text-sm text-muted-foreground leading-relaxed mb-5">
                  {m.description}
                </p>
                <div className="flex flex-wrap gap-2">
                  {m.skills.map((skill) => (
                    <span
                      key={skill}
                      className="px-2.5 py-1 rounded-md bg-secondary text-xs font-medium text-foreground/95 border border-border"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
