import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { experiences } from '@/data/portfolio';
import experienceVisual from '@/assets/experience-dts.jpg';

export const Experience = () => {
  return (
    <section
      id="experience"
      className="border-t border-border bg-background py-20 md:py-24 scroll-mt-20"
    >
      <div className="mx-auto max-w-[1500px] px-6 md:px-12 lg:px-20">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.55 }}
          className="mb-12 max-w-2xl"
        >
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.25em] text-primary">
            03 <span className="text-accent">/</span> EXPERIENCE
          </p>
          <h2 className="font-display mb-4 text-3xl font-medium tracking-tight sm:text-4xl md:text-5xl">
            Where I&apos;ve been building.
          </h2>
          <p className="text-base leading-relaxed text-muted-foreground md:text-lg">
            Applying AI-assisted workflows, creative content generation, and modern web development in real-world engagements.
          </p>
        </motion.div>

        <div className="space-y-6">
          {experiences.map((item, index) => {
            const validSamples = (item.workSamples ?? []).filter(
              (sample) => sample.label.trim() && sample.url.trim()
            );

            return (
              <motion.article
                key={item.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
                className="glass relative overflow-hidden rounded-2xl border border-primary/35 bg-primary/[0.03] p-6 transition-colors hover:border-primary/50 sm:p-8 lg:p-10"
              >
                <div className="flex flex-col gap-4 border-b border-border pb-6 md:flex-row md:items-start md:justify-between">
                  <div>
                    <div className="mb-2 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-semibold uppercase tracking-wider text-primary">
                      <span>{item.company}</span>
                      <span className="text-accent" aria-hidden="true">
                        /
                      </span>
                      <span className="text-muted-foreground">{item.employmentType}</span>
                      <span className="text-accent" aria-hidden="true">
                        /
                      </span>
                      <span className="text-muted-foreground">{item.workMode}</span>
                    </div>
                    <h3 className="font-display text-2xl font-medium tracking-tight text-foreground sm:text-3xl">
                      {item.role}
                    </h3>
                  </div>

                  <div className="inline-flex w-fit shrink-0 items-center gap-2 rounded-full border border-accent/35 bg-accent/15 px-3.5 py-1.5">
                    <span
                      className="h-2 w-2 rounded-full bg-accent motion-safe:animate-pulse"
                      aria-hidden="true"
                    />
                    <span className="text-xs font-semibold uppercase tracking-wider text-accent">
                      {item.dates}
                    </span>
                  </div>
                </div>

                <div className="mt-6 grid gap-8 lg:grid-cols-12 lg:items-start">
                  <div className="space-y-5 lg:col-span-5">
                    <figure className="min-w-0">
                      <div className="overflow-hidden rounded-xl border border-border bg-secondary">
                        <img
                          src={experienceVisual}
                          alt="Editorial workspace depicting AI video generation and AI-assisted web development"
                          width={1200}
                          height={800}
                          loading="lazy"
                          className="aspect-[3/2] w-full object-cover transition-transform duration-700 motion-safe:hover:scale-105"
                        />
                      </div>
                      <figcaption className="mt-2.5 text-xs text-muted-foreground">
                        Editorial visual · AI creative content &amp; web development
                      </figcaption>
                    </figure>

                    <div className="space-y-4">
                      {item.summary.map((paragraph) => (
                        <p
                          key={paragraph}
                          className="text-sm leading-relaxed text-muted-foreground sm:text-base"
                        >
                          {paragraph}
                        </p>
                      ))}
                    </div>
                  </div>

                  <div className="lg:col-span-7">
                    <h4 className="mb-4 flex items-center gap-3 text-xs font-semibold uppercase tracking-wider text-primary">
                      <span className="h-px w-6 bg-primary" aria-hidden="true" />
                      Key Responsibilities &amp; Experience
                    </h4>
                    <ul className="space-y-3">
                      {item.responsibilities.map((responsibility) => (
                        <li
                          key={responsibility}
                          className="flex gap-3 text-sm leading-relaxed text-foreground/90 sm:text-base"
                        >
                          <span
                            className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary"
                            aria-hidden="true"
                          />
                          <span>{responsibility}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="mt-8 border-t border-border pt-6">
                  <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                    Skills &amp; Tools
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {item.skills.map((skill) => (
                      <span
                        key={skill}
                        className="rounded-md border border-border bg-secondary px-2.5 py-1 text-xs font-medium text-foreground/95"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                {validSamples.length > 0 && (
                  <div className="mt-6 border-t border-border pt-5">
                    <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                      Work samples
                    </p>
                    <div className="flex flex-wrap gap-3">
                      {validSamples.map((sample) => (
                        <a
                          key={`${sample.label}-${sample.url}`}
                          href={sample.url}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-border bg-secondary/70 px-3.5 py-2 text-xs font-medium text-foreground transition-colors hover:border-primary/40 hover:text-primary"
                        >
                          {sample.label}
                          <ArrowUpRight size={14} aria-hidden="true" />
                        </a>
                      ))}
                    </div>
                  </div>
                )}
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
