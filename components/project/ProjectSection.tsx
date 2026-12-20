import type { ReactNode } from 'react';
import { AnimatedSection } from '@/components/AnimatedSection';

export function ProjectSection({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  if (!children) return null;

  return (
    <AnimatedSection>
      <section className="space-y-3">
        <h2 className="text-sm font-semibold">{title}</h2>
        {children}
      </section>
    </AnimatedSection>
  );
}
