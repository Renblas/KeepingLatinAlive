#!/bin/bash
sed -i "s|import Link from 'next/link';|import Link from 'next/link';\nimport NextLessonButton from '../../../components/lesson/NextLessonButton';|" /home/mern/KeepLatinAlive/app/lessons/\[slug\]/page.tsx

sed -i 's|{nextLesson ? (<Link href={`/lessons/${nextLesson.slug}`} className="bg-red-800 text-amber-50 px-8 py-3 rounded-lg font-bold hover:bg-red-700 transition-colors">|{nextLesson ? (<NextLessonButton currentSlug={slug} nextSlug={nextLesson.slug} hasQuiz={lesson.components.some(c => c.type === "quiz")} />|g' /home/mern/KeepLatinAlive/app/lessons/\[slug\]/page.tsx

sed -i 's|Next Lesson →| |g' /home/mern/KeepLatinAlive/app/lessons/\[slug\]/page.tsx
sed -i 's|</Link>) : (<div />)}|</Link>) : (<div />)}|g' /home/mern/KeepLatinAlive/app/lessons/\[slug\]/page.tsx
