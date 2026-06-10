'use server'

import { auth } from '@clerk/nextjs/server';
import dbConnect from '../lib/db';
import UserProgress from '../models/UserProgress';

export async function getUserProgress() {
  const { userId } = await auth();
  if (!userId) return null;

  await dbConnect();
  const progress = await (UserProgress as any).findOne({ userId });
  return progress ? JSON.parse(JSON.stringify(progress)) : { userId, completedLessons: [], quizScores: [] };
}

export async function saveQuizResult(lessonSlug: string, score: number, totalQuestions: number) {
  const { userId } = await auth();
  if (!userId) throw new Error('Not authenticated');

  await dbConnect();
  
  const progress = await (UserProgress as any).findOneAndUpdate(
    { userId },
    { 
      $addToSet: { completedLessons: lessonSlug },
      $push: { quizScores: { lessonSlug, score, totalQuestions } }
    },
    { upsert: true, new: true }
  );
  
  return JSON.parse(JSON.stringify(progress));
}

export async function markLessonComplete(lessonSlug: string) {
  const { userId } = await auth();
  if (!userId) throw new Error('Not authenticated');

  await dbConnect();
  
  const progress = await (UserProgress as any).findOneAndUpdate(
    { userId },
    { $addToSet: { completedLessons: lessonSlug } },
    { upsert: true, new: true }
  );
  
  return JSON.parse(JSON.stringify(progress));
}
