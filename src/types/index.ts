export interface User {
  id: string;
  username: string;
  email: string;
  role: 'student' | 'admin';
}

export interface Question {
  id: string;
  text: string;
  options: string[];
  correctAnswer: number;
  category: string;
  difficulty: 'easy' | 'medium' | 'hard';
}

export interface Exam {
  id: string;
  title: string;
  description: string;
  duration: number; // in minutes
  questions: Question[];
  totalMarks: number;
  passingMarks: number;
  isActive: boolean;
}

export interface Answer {
  questionId: string;
  selectedOption: number;
  isCorrect: boolean;
}

export interface ExamResult {
  id: string;
  examId: string;
  userId: string;
  answers: Answer[];
  score: number;
  percentage: number;
  timeSpent: number; // in minutes
  submittedAt: Date;
  passed: boolean;
}

export interface ExamSession {
  examId: string;
  startTime: Date;
  endTime: Date;
  currentQuestionIndex: number;
  answers: Record<string, number>;
  isSubmitted: boolean;
}