import { motion } from 'framer-motion';
import { skills } from '@/data/portfolio';
import programmingImage from '@/assets/skill-programming.jpg';
import dataImage from '@/assets/skill-data.jpg';
import webImage from '@/assets/skill-web.jpg';
import toolsImage from '@/assets/skill-tools.jpg';

const skillImages = [programmingImage, dataImage, webImage, toolsImage];

const tickerItems = [
  'Python',
  'Machine Learning',
  'Data Science',
  'React',
  'TypeScript',
  'Next.js',
  'Tailwind CSS',
  'Prisma',
  'PostgreSQL',
  'Recharts',
  'Three.js',
  'Pandas',
  'NumPy',
  'Scikit-learn',
  'Vite',
  'Firebase',
  'Vercel',
];

export const Skills = () => (
  <section id="skills" className="scroll-mt-20 border-b border-border bg-background py-20 md:py-24">
    <div className="mx-auto max-w-[1500px] px-6 md:px-12 lg:px-20">
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-60px' }}
        transition={{ duration: 0.55 }}
        className="mb-10 max-w-2xl"
      >
        <p className="mb-3 text-xs font-semibold uppercase tracking-[0.25em] text-primary">
          05 <span className="text-accent">/</span> SKILLS
        </p>
        <h2 className="font-display text-3xl sm:text-4xl md:text-5xl">Tools I use to build.</h2>
      </motion.div>

      <div
        className="tech-marquee relative mb-12 overflow-hidden rounded-2xl border border-border bg-surface-alt py-3.5"
        aria-label="Tech stack highlights"
      >
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-10 bg-gradient-to-r from-surface-alt to-transparent" aria-hidden="true" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-10 bg-gradient-to-l from-surface-alt to-transparent" aria-hidden="true" />
        <div className="tech-marquee-track gap-3 px-4">
          {tickerItems.map((item, idx) => (
            <span
              key={`a-${item}`}
              className="inline-flex shrink-0 items-center gap-2.5 rounded-full border border-border bg-card px-3.5 py-1.5 text-xs font-medium text-foreground"
            >
              <span
                className={`h-1.5 w-1.5 rounded-full ${idx % 4 === 0 ? 'bg-accent' : 'bg-primary'}`}
                aria-hidden="true"
              />
              {item}
            </span>
          ))}
          {tickerItems.map((item, idx) => (
            <span
              key={`b-${item}`}
              aria-hidden="true"
              className="inline-flex shrink-0 items-center gap-2.5 rounded-full border border-border bg-card px-3.5 py-1.5 text-xs font-medium text-foreground motion-reduce:hidden"
            >
              <span
                className={`h-1.5 w-1.5 rounded-full ${idx % 4 === 0 ? 'bg-accent' : 'bg-primary'}`}
              />
              {item}
            </span>
          ))}
        </div>
      </div>

      <div className="grid gap-8 sm:grid-cols-2 xl:grid-cols-4">
        {skills.map((group, groupIndex) => (
          <motion.div
            key={group.category}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.5, delay: groupIndex * 0.08 }}
            className="min-w-0"
          >
            <div className="relative mb-6 aspect-[3/2] overflow-hidden border border-border bg-secondary rounded-xl">
              <img
                src={skillImages[groupIndex]}
                alt={`${group.category} in practice`}
                width={1200}
                height={800}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-700 motion-safe:hover:scale-105"
              />
            </div>
            <h3 className="mb-4 border-b border-border pb-3 text-lg font-semibold text-foreground">{group.category}</h3>
            <ul className="flex flex-wrap gap-2">
              {group.items.map((skill) => (
                <li key={skill} className="rounded-md border border-border bg-secondary px-3 py-1.5 text-xs font-medium text-foreground/95">
                  {skill}
                </li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);