import { useState, useEffect } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { Project, getProjectRepoUrl, isRepoToConfirm } from '@/data/portfolio';
import { ExternalLink } from 'lucide-react';
import { ProjectModal } from './ProjectModal';
import { useProjects } from '@/lib/projects';
import { ProjectImage } from './ProjectImage';
import { ProjectSkeleton } from './ProjectSkeleton';

const GithubIcon = ({ size = 18 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
  </svg>
);

const YEAR_ORDER: Record<string, number> = {
  '3rd Year': 3,
  '2nd Year': 2,
  '1st Year': 1,
};

const YEAR_FILTERS = ['3rd Year', '2nd Year', '1st Year'] as const;

const sortProjects = (list: Project[]) =>
  [...list].sort((a, b) => {
    const yearA = YEAR_ORDER[a.year] || 0;
    const yearB = YEAR_ORDER[b.year] || 0;
    if (yearB !== yearA) return yearB - yearA;
    return (b.order || 0) - (a.order || 0);
  });

const ProjectCard = ({
  project,
  onClick,
  highlighted = false,
}: {
  project: Project;
  onClick: () => void;
  highlighted?: boolean;
}) => {
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x, { stiffness: 150, damping: 20 });
  const mouseYSpring = useSpring(y, { stiffness: 150, damping: 20 });

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ['4deg', '-4deg']);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ['-4deg', '4deg']);

  const [canTilt, setCanTilt] = useState(false);

  useEffect(() => {
    setCanTilt(window.matchMedia('(pointer: fine)').matches);
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!canTilt) return;
    const rect = e.currentTarget.getBoundingClientRect();
    x.set((e.clientX - rect.left) / rect.width - 0.5);
    y.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleMouseLeave = () => {
    if (!canTilt) return;
    x.set(0);
    y.set(0);
  };

  const hasValidLiveUrl =
    Boolean(project.liveUrl) && project.liveUrl !== 'https://ai-assistant-preview.vercel.app';
  const repoUrl = getProjectRepoUrl(project.githubUrl);
  const repoPending = isRepoToConfirm(project.githubUrl);
  const isInProgress = project.id === 'ai-assistant' || project.description.includes('[IN PROGRESS]');
  const cleanDescription = project.description.replace(/^\[IN PROGRESS\]\s*/i, '');

  return (
    <motion.article
      initial={{ opacity: 0, scale: 0.97, y: 12 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.25 }}
      style={canTilt ? { rotateX, rotateY, transformStyle: 'preserve-3d', perspective: 1000 } : {}}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={onClick}
      data-cursor-text="View"
      className={`glass rounded-2xl p-5 sm:p-6 group hover:border-primary/50 motion-safe:hover:-translate-y-1.5 transition-all duration-300 relative overflow-hidden h-full flex flex-col cursor-pointer active:scale-[0.99] hover:shadow-[0_18px_40px_-15px_rgba(0,0,0,0.55)] ${
        highlighted ? 'border-primary/35 bg-primary/[0.04]' : ''
      }`}
    >
      <div className="absolute inset-0 bg-gradient-to-tr from-primary/10 via-transparent to-accent/10 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
      <div
        className="mb-5 aspect-[16/10] bg-secondary rounded-xl overflow-hidden relative border border-white/10"
        style={canTilt ? { transform: 'translateZ(16px)' } : {}}
      >
        <div className="absolute top-0 left-0 right-0 h-6 bg-white/10 flex items-center px-3 gap-1.5 z-10 border-b border-white/10">
          <div className="w-2 h-2 rounded-full bg-red-500/70" />
          <div className="w-2 h-2 rounded-full bg-yellow-500/70" />
          <div className="w-2 h-2 rounded-full bg-green-500/70" />
        </div>
        <div className="absolute inset-0 pt-6 group-hover:scale-105 transition-transform duration-700 ease-out">
          <ProjectImage
            src={project.image}
            alt={project.title}
            fallbackText={project.category}
            isSpecialAI={project.id === 'ai-assistant'}
          />
        </div>
      </div>

      <div style={canTilt ? { transform: 'translateZ(24px)' } : {}} className="flex flex-col flex-grow">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
          <span className="text-xs font-semibold text-primary uppercase tracking-wider">
            {project.year} · {project.category}
          </span>
          {isInProgress && (
            <span className="px-2.5 py-0.5 rounded-full bg-accent/15 text-accent text-xs font-semibold border border-accent/35">
              In Progress
            </span>
          )}
        </div>

        <h4 className="text-xl font-bold group-hover:text-primary transition-colors leading-snug mb-2">
          {project.title}
        </h4>

        <p
          className={`text-muted-foreground text-sm mb-4 leading-relaxed ${
            highlighted ? 'line-clamp-1' : 'line-clamp-3'
          }`}
        >
          {cleanDescription}
        </p>

        {project.role && (
          <p className="text-xs text-muted-foreground mb-4">
            <span className="font-semibold text-foreground/85">Role:</span>{' '}
            <span>{project.role}</span>
          </p>
        )}

        <div className="flex flex-wrap gap-2 mb-6 mt-auto">
          {project.technologies?.slice(0, 4).map((tech) => (
            <span
              key={tech}
              className="px-2.5 py-1 rounded-md bg-secondary text-xs font-medium text-foreground/85 border border-white/5 group-hover:bg-primary/10 group-hover:text-primary transition-colors"
            >
              {tech}
            </span>
          ))}
        </div>

        <div className="pt-4 border-t border-white/10 group-hover:border-primary/25 transition-colors">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-2 relative z-10" onClick={(e) => e.stopPropagation()}>
              {hasValidLiveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-1.5 px-3 py-2 glass rounded-lg text-xs font-semibold text-foreground/90 hover:text-primary hover:border-primary/40 transition-all"
                  aria-label={`Live demo for ${project.title}`}
                >
                  <ExternalLink size={16} aria-hidden="true" />
                  <span>Live Demo</span>
                </a>
              )}
              {repoUrl ? (
                <a
                  href={repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-1.5 px-3 py-2 glass rounded-lg text-xs font-semibold text-foreground/90 hover:text-primary hover:border-primary/40 transition-all"
                  aria-label={`GitHub source for ${project.title}`}
                >
                  <GithubIcon size={16} />
                  <span>GitHub</span>
                </a>
              ) : (
                repoPending && (
                  <span
                    className="inline-flex min-h-[44px] items-center gap-1.5 px-3 py-2 rounded-lg border border-border bg-secondary/50 text-xs font-medium text-muted-foreground"
                    title="GitHub repository URL to confirm"
                  >
                    <GithubIcon size={16} />
                    <span>GitHub · To confirm</span>
                  </span>
                )
              )}
            </div>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onClick();
              }}
              className="inline-flex min-h-[44px] items-center px-4 py-2 bg-primary/15 text-primary text-xs font-bold uppercase tracking-wider rounded-lg border border-primary/25 hover:bg-primary/25 transition-all"
            >
              Details →
            </button>
          </div>
        </div>
      </div>
    </motion.article>
  );
};

export const Projects = () => {
  const { projects: allProjects, loading } = useProjects();
  const [filter, setFilter] = useState('All');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const sortedAll = sortProjects(allProjects);

  // Top 3 completed featured projects right after Intro (AI Assistant stays in the Projects list below).
  const bestProjects = sortedAll
    .filter((p) => p.featured && p.id !== 'ai-assistant')
    .slice(0, 3);
  const bestIds = new Set(bestProjects.map((p) => p.id));
  const remainingProjects = sortedAll.filter((p) => !bestIds.has(p.id));

  // Only expose year tabs that actually have projects, and hide tabs if there are too few projects.
  const availableYears = YEAR_FILTERS.filter((year) =>
    remainingProjects.some((p) => p.year?.trim() === year)
  );
  const showFilterTabs = remainingProjects.length > 6 && availableYears.length > 1;
  const activeFilter =
    filter === 'All' || availableYears.includes(filter as (typeof YEAR_FILTERS)[number])
      ? filter
      : 'All';

  const filteredRemaining =
    !showFilterTabs || activeFilter === 'All'
      ? remainingProjects
      : remainingProjects.filter((p) => p.year?.trim() === activeFilter);

  return (
    <section id="projects" className="py-20 md:py-24 bg-background scroll-mt-20">
      <div className="mx-auto max-w-[1500px] px-6 md:px-12 lg:px-20">
        {/* Highlighted Best Projects */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.55 }}
          className="mb-12 max-w-2xl"
        >
          <p className="text-xs font-semibold text-primary uppercase tracking-[0.25em] mb-3">
            02 <span className="text-accent">/</span> SELECTED PROJECTS
          </p>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-medium tracking-tight mb-4">
            Best work to start with.
          </h2>
          <p className="text-muted-foreground text-base md:text-lg leading-relaxed">
            My top three deployed projects across AI systems and interactive web engineering.
          </p>
        </motion.div>

        {loading ? (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 items-stretch mb-20">
            {Array.from({ length: 3 }).map((_, i) => (
              <ProjectSkeleton key={i} />
            ))}
          </div>
        ) : (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 items-stretch mb-20">
            {bestProjects.map((project) => (
              <ProjectCard
                key={project.id}
                project={project}
                highlighted
                onClick={() => setSelectedProject(project)}
              />
            ))}
          </div>
        )}

        {/* Remaining Projects (including AI Assistant) */}
        {remainingProjects.length > 0 && (
          <div className="border-t border-border pt-16">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
              <div>
                <h3 className="font-display text-2xl sm:text-3xl font-medium tracking-tight mb-2">
                  More Projects &amp; Experiments
                </h3>
                <p className="text-muted-foreground text-sm sm:text-base">
                  Including my in-progress AI Assistant and earlier web builds.
                </p>
              </div>

              {showFilterTabs && (
                <div className="flex flex-wrap gap-2" role="group" aria-label="Filter projects by year">
                  {(['All', ...availableYears] as const).map((c) => (
                    <button
                      type="button"
                      key={c}
                      aria-pressed={activeFilter === c}
                      onClick={() => setFilter(c)}
                      className={`min-h-[44px] px-5 py-2 rounded-full transition-all duration-300 font-bold text-xs uppercase tracking-wider ${
                        activeFilter === c
                          ? 'bg-primary text-primary-foreground shadow-lg shadow-primary/20'
                          : 'bg-secondary hover:bg-secondary/80 text-foreground'
                      }`}
                    >
                      {c}
                    </button>
                  ))}
                </div>
              )}
            </div>

            <motion.div
              key={activeFilter}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.22 }}
              className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 items-stretch"
            >
              {filteredRemaining.map((project) => (
                <ProjectCard
                  key={project.id}
                  project={project}
                  onClick={() => setSelectedProject(project)}
                />
              ))}
            </motion.div>
          </div>
        )}

        <ProjectModal
          project={selectedProject}
          isOpen={!!selectedProject}
          onClose={() => setSelectedProject(null)}
        />
      </div>
    </section>
  );
};
