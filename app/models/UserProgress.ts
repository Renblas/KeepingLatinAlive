import mongoose, { Schema, model, models } from 'mongoose';

const UserProgressSchema = new Schema({
  userId: { type: String, required: true, unique: true },
  completedLessons: [{ type: String }],
  quizScores: [{
    lessonSlug: { type: String, required: true },
    score: { type: Number, required: true },
    totalQuestions: { type: Number, required: true },
    createdAt: { type: Date, default: Date.now }
  }]
});

const UserProgress = models.UserProgress || model('UserProgress', UserProgressSchema);

export default UserProgress;
