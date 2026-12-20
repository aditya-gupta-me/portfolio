import TechChip from '@/components/TechChip';

export function ProjectStack({ technologies }: { technologies: string[] }) {
  if (technologies.length === 0) return null;

  return (
    <div
      className="flex flex-wrap gap-1.5 animate-fade-up"
      style={{ animationDelay: '120ms' }}
      aria-label="Technologies used"
    >
      {technologies.map((name) => (
        <TechChip key={name} technology={{ name }} />
      ))}
    </div>
  );
}
