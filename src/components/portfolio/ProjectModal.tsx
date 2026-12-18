import { useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Project, getProjectRepoUrl, isRepoToConfirm } from '@/data/portfolio';
import { ExternalLink, X } from 'lucide-react';
import { ProjectImage } from './ProjectImage';

const GithubIcon = ({ size = 16 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path></svg>
);

export const ProjectModal = ({
  project,
  isOpen,
  onClose,
}: {
  project: Project | null;
  isOpen: boolean;
  onClose: () => void;
}) => {
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!isOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeBtnRef.current?.focus();

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!project) return null;

  const repoUrl = getProjectRepoUrl(project.githubUrl);
  const repoPending = isRepoToConfirm(project.githubUrl);
  const isInProgress = project.id === 'ai-assistant' || project.description.includes('[IN PROGRESS]');
  const cleanDescription = project.description.replace(/^\[IN PROGRESS\]\s*/i, '');
  const fullDescription = project.longDescription || cleanDescription;

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-8"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-background/80 backdrop-blur-sm"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 24 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 24 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="w-full max-w-5xl glass rounded-3xl md:rounded-[2rem] overflow-hidden relative z-10 max-h-[90vh] overflow-y-auto border border-white/15"
          >
            <button
              ref={closeBtnRef}
              type="button"
              onClick={onClose}
              aria-label="Close project details"
              className="absolute top-4 right-4 sm:top-6 sm:right-6 flex h-11 w-11 items-center justify-center rounded-full bg-background/85 backdrop-blur-md border border-white/15 text-foreground hover:bg-secondary z-20 transition-colors"
            >
              <X size={20} />
            </button>

            <div className="grid md:grid-cols-2">
              <div className="aspect-[16/10] md:aspect-auto bg-secondary relative overflow-hidden md:min-h-[420px]">
                <ProjectImage
                  src={project.image}
                  alt={project.title}
                  fallbackText={project.category}
                  isSpecialAI={project.id === 'ai-assistant'}
                />
              </div>

              <div className="p-5 sm:p-8 md:p-12">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-primary text-sm font-bold uppercase tracking-wider">{project.year}</span>
                  {isInProgress && (
                    <span className="px-2.5 py-0.5 rounded-full bg-primary/15 text-primary text-xs font-semibold border border-primary/30">
                      In Progress
                    </span>
                  )}
                </div>
                <h2 id="project-modal-title" className="text-2xl sm:text-3xl font-bold mt-2 mb-4">{project.title}</h2>
                <div className="flex flex-wrap items-center gap-2 mb-6">
                  <span className="inline-block px-3 py-1 bg-secondary rounded-full text-xs text-muted-foreground uppercase tracking-widest border border-border">
                    {project.category}
                  </span>
                  {project.role && (
                    <span className="inline-block px-3 py-1 bg-secondary rounded-full text-xs text-foreground/90 border border-border">
                      <span className="text-muted-foreground">Role:</span> {project.role}
                    </span>
                  )}
                </div>

                <p className="text-muted-foreground mb-6 text-base sm:text-lg leading-relaxed">
                  {fullDescription}
                </p>

                {(project.problem || project.solution) && (
                  <div className="mb-6 space-y-4 p-5 sm:p-6 glass border border-primary/15 rounded-2xl bg-primary/5">
                    {project.problem && (
                      <div>
                        <h3 className="text-xs font-bold uppercase tracking-wider text-primary mb-1">Problem</h3>
                        <p className="text-sm sm:text-base text-foreground/85 leading-relaxed">{project.problem}</p>
                      </div>
                    )}
                    {project.solution && (
                      <div>
                        <h3 className="text-xs font-bold uppercase tracking-wider text-primary mb-1">Solution</h3>
                        <p className="text-sm sm:text-base text-foreground/85 leading-relaxed">{project.solution}</p>
                      </div>
                    )}
                  </div>
                )}

                {project.features && project.features.length > 0 && (
                  <div className="mb-6">
                    <h3 className="text-sm font-bold uppercase tracking-widest mb-3">Features</h3>
                    <ul className="space-y-2">
                      {project.features.map((feature) => (
                        <li key={feature} className="flex items-start gap-2.5 text-sm text-muted-foreground leading-relaxed">
                          <span className="w-1.5 h-1.5 rounded-full bg-primary mt-2 shrink-0" aria-hidden="true" />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                <div className="mb-8">
                  <h3 className="text-sm font-bold uppercase tracking-widest mb-4">Stack</h3>
                  <div className="flex flex-wrap gap-2">
                    {project.technologies?.map(tech => (
                      <span key={tech} className="px-3 py-1 bg-secondary rounded-lg text-sm border border-border">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex flex-wrap gap-4 mt-auto">
                  {project.liveUrl && project.liveUrl !== 'https://ai-assistant-preview.vercel.app' && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="min-h-[44px] px-6 py-3 bg-primary text-primary-foreground rounded-full font-bold inline-flex items-center gap-2 hover:opacity-95 transition-all active:scale-95"
                    >
                      <ExternalLink size={20} aria-hidden="true" /> Live Demo
                    </a>
                  )}
                  {repoUrl ? (
                    <a href={repoUrl} target="_blank" rel="noopener noreferrer" className="min-h-[44px] px-6 py-3 border border-white/15 rounded-full font-bold inline-flex items-center gap-2 hover:bg-white/5 transition-all active:scale-95">
                      <GithubIcon size={20} /> GitHub
                    </a>
                  ) : (
                    repoPending && (
                      <span
                        className="min-h-[44px] px-6 py-3 border border-border bg-secondary/50 rounded-full font-medium text-sm text-muted-foreground inline-flex items-center gap-2"
                        title="GitHub repository URL to confirm"
                      >
                        <GithubIcon size={20} /> GitHub · To confirm
                      </span>
                    )
                  )}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
