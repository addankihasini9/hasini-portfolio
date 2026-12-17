import { useSpring, useMotionValue, useInView, useReducedMotion } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';
import { useMilestones, useProjects } from '@/lib/projects';

const AnimatedNumber = ({ value }: { value: string }) => {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-40px' });
  const prefersReducedMotion = useReducedMotion();
  const numericValue = parseInt(value, 10) || 0;
  const isPlus = value.includes('+');
  const count = useMotionValue(numericValue);
  const rounded = useSpring(count, { stiffness: 50, damping: 22, restDelta: 0.001 });
  // Initialize to the real value so SSR and no-animation environments never show 0.
  const [display, setDisplay] = useState(numericValue.toString());
  const hasAnimatedRef = useRef(false);

  useEffect(() => {
    setDisplay(numericValue.toString());
    count.set(numericValue);
  }, [numericValue, count]);

  useEffect(() => {
    if (isInView && !prefersReducedMotion && !hasAnimatedRef.current && numericValue > 0) {
      hasAnimatedRef.current = true;
      count.jump(0);
      count.set(numericValue);
    }
  }, [isInView, prefersReducedMotion, numericValue, count]);

  useEffect(() => {
    return rounded.on('change', (latest) => {
      const next = Math.min(numericValue, Math.max(0, Math.round(latest)));
      setDisplay(next.toString());
    });
  }, [rounded, numericValue]);

  return (
    <span ref={ref} className="tabular-nums">
      {display}{isPlus ? '+' : ''}
    </span>
  );
};

export const Stats = () => {
  const { projects } = useProjects();
  const { milestones } = useMilestones();
  const yearsCount = milestones.length || 3;

  const stats = [
    { label: 'Projects Built', value: `${projects.length}` },
    { label: 'Years of Growth', value: `${yearsCount}` },
  ];

  return (
    <section className="py-16 relative overflow-hidden bg-background border-y border-white/5">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-2 gap-10 max-w-2xl mx-auto">
          {stats.map((stat) => (
            <div key={stat.label} className="relative group text-center">
              <div className="mb-2">
                <span className="text-5xl md:text-6xl font-black tracking-tighter text-foreground group-hover:text-primary transition-colors duration-500">
                  <AnimatedNumber value={stat.value} />
                </span>
              </div>
              <div className="h-px w-8 bg-primary/40 mx-auto mb-3 group-hover:w-16 transition-all duration-500" />
              <div className="text-xs font-bold text-muted-foreground uppercase tracking-[0.2em]">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
