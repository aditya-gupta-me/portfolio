import type { Metadata } from 'next';
import ResumeViewer from '@/components/ResumeViewer';
import { createPageMetadata } from '@/lib/metadata';

export const metadata: Metadata = createPageMetadata({
  title: 'Resume',
  description: 'Resume of Aditya Gupta.',
  path: '/resume',
});

export default function ResumePage() {
  return <ResumeViewer />;
}
