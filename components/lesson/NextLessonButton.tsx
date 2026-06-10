'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useTransition } from 'react';
import { markLessonComplete } from '../../app/actions/progress';

interface NextLessonButtonProps {
  currentSlug: string;
  nextSlug: string;
  hasQuiz: boolean;
}

export default function NextLessonButton({ currentSlug, nextSlug, hasQuiz }: NextLessonButtonProps) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();

  const handleNextClick = async (e: React.MouseEvent) => {
    // If it has a quiz, completing the quiz already handles the progress
    // If it doesn't, we need to mark it complete when they navigate forward
    if (!hasQuiz) {
      e.preventDefault();
      startTransition(async () => {
        await markLessonComplete(currentSlug);
        router.push(`/lessons/${nextSlug}`);
      });
    }
  };

  return (
    <Link 
      href={`/lessons/${nextSlug}`} 
      onClick={handleNextClick}
      className={`bg-red-800 text-amber-50 px-8 py-3 rounded-lg font-bold hover:bg-red-700 transition-colors ${isPending ? 'opacity-50 pointer-events-none' : ''}`}
    >
      {isPending ? 'Loading...' : 'Next Lesson →'}
    </Link>
  );
}
