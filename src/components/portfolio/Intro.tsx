import { motion } from 'framer-motion';
import { BrainCircuit, ChartNoAxesCombined, Code2, Workflow } from 'lucide-react';

const areas = [
  { title: 'AI & machine learning', desc: 'Building systems that turn complex inputs into useful decisions.', icon: BrainCircuit },
  { title: 'Data science', desc: 'Finding patterns and making information easier to act on.', icon: ChartNoAxesCombined },
  { title: 'Web development', desc: 'Designing and engineering thoughtful digital experiences.', icon: Code2 },
  { title: 'Connected systems', desc: 'Exploring sensors and intelligent workflows at SmartCity Lab.', icon: Workflow },
];

export const Intro = () => (
  <section className="border-b border-border bg-surface-alt py-16 md:py-24">
    <div className="mx-auto max-w-[1500px] px-6 md:px-12 lg:px-20">
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-60px' }}
        transition={{ duration: 0.55 }}
        className="mb-10 grid gap-4 md:mb-12 md:grid-cols-[1fr_2fr] md:items-end md:gap-12"
      >
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">01 <span className="text-accent">/</span> EXPERTISE</p>
        <h2 className="font-display max-w-3xl text-3xl font-medium leading-tight sm:text-4xl md:text-6xl">Curiosity meets <em className="font-normal text-primary">execution.</em></h2>
      </motion.div>
      <div className="grid border-t border-border sm:grid-cols-2 xl:grid-cols-4">
        {areas.map(({ title, desc, icon: Icon }, i) => (
          <motion.div key={title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-40px' }} transition={{ duration: 0.5, delay: i * 0.08 }} className="border-b border-border py-7 sm:px-6 sm:odd:pl-0 sm:odd:border-r xl:border-b-0 xl:border-r xl:px-7 xl:first:pl-0 xl:last:border-r-0">
            <Icon className={`mb-6 md:mb-8 ${i === 3 ? 'text-accent' : 'text-primary'}`} size={27} strokeWidth={1.5} aria-hidden="true" />
            <h3 className="mb-2.5 text-lg font-semibold text-foreground">{title}</h3>
            <p className="max-w-xs text-sm leading-relaxed text-muted-foreground">{desc}</p>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);
