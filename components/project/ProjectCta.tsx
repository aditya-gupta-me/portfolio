import Link from 'next/link';

const SITE_EMAIL = 'aditya.gupta.leads@gmail.com';

export function ProjectCta() {
  return (
    <p className="text-xs text-muted">
      Interested?{' '}
      <Link
        href="/resume"
        className="underline underline-offset-4 decoration-black/20 dark:decoration-white/20 hover:text-black dark:hover:text-white hover:decoration-black/50 dark:hover:decoration-white/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black dark:focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#FAF9F7] dark:focus-visible:ring-offset-[#0a0a0a] rounded-sm transition-colors"
      >
        Resume
      </Link>
      {' · '}
      <a
        href={`mailto:${SITE_EMAIL}`}
        className="underline underline-offset-4 decoration-black/20 dark:decoration-white/20 hover:text-black dark:hover:text-white hover:decoration-black/50 dark:hover:decoration-white/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black dark:focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#FAF9F7] dark:focus-visible:ring-offset-[#0a0a0a] rounded-sm transition-colors"
      >
        Email
      </a>
    </p>
  );
}
