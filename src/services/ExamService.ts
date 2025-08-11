import { Exam, Question, ExamResult, ExamSession } from '../types';

// Mock data that would typically come from Java Spring Boot API
const MOCK_QUESTIONS: Question[] = [
  {
    id: '1',
    text: 'What is the capital of France?',
    options: ['London', 'Berlin', 'Paris', 'Madrid'],
    correctAnswer: 2,
    category: 'Geography',
    difficulty: 'easy'
  },
  {
    id: '2',
    text: 'Which programming language is known for "Write Once, Run Anywhere"?',
    options: ['Python', 'Java', 'C++', 'JavaScript'],
    correctAnswer: 1,
    category: 'Programming',
    difficulty: 'medium'
  },
  {
    id: '3',
    text: 'What is the time complexity of binary search?',
    options: ['O(n)', 'O(log n)', 'O(n²)', 'O(1)'],
    correctAnswer: 1,
    category: 'Data Structures',
    difficulty: 'medium'
  },
  {
    id: '4',
    text: 'Which HTTP method is used to update a resource?',
    options: ['GET', 'POST', 'PUT', 'DELETE'],
    correctAnswer: 2,
    category: 'Web Development',
    difficulty: 'easy'
  },
  {
    id: '5',
    text: 'What does SQL stand for?',
    options: ['Structured Query Language', 'Simple Query Language', 'Standard Query Language', 'System Query Language'],
    correctAnswer: 0,
    category: 'Database',
    difficulty: 'easy'
  }
];

const MOCK_EXAMS: Exam[] = [
  {
    id: '1',
    title: 'General Knowledge Quiz',
    description: 'Test your general knowledge across various topics',
    duration: 30,
    questions: MOCK_QUESTIONS,
    totalMarks: 50,
    passingMarks: 30,
    isActive: true
  }
];

export class ExamService {
  static async getAvailableExams(): Promise<Exam[]> {
    // Simulate API call delay
    await new Promise(resolve => setTimeout(resolve, 500));
    return MOCK_EXAMS.filter(exam => exam.isActive);
  }

  static async getExamById(examId: string): Promise<Exam | null> {
    await new Promise(resolve => setTimeout(resolve, 300));
    return MOCK_EXAMS.find(exam => exam.id === examId) || null;
  }

  static async submitExam(examSession: ExamSession, userId: string): Promise<ExamResult> {
    await new Promise(resolve => setTimeout(resolve, 500));
    
    const exam = await this.getExamById(examSession.examId);
    if (!exam) throw new Error('Exam not found');

    let correctAnswers = 0;
    const answers = exam.questions.map(question => {
      const selectedOption = examSession.answers[question.id];
      const isCorrect = selectedOption === question.correctAnswer;
      if (isCorrect) correctAnswers++;
      
      return {
        questionId: question.id,
        selectedOption: selectedOption ?? -1,
        isCorrect
      };
    });

    const score = (correctAnswers / exam.questions.length) * exam.totalMarks;
    const percentage = (score / exam.totalMarks) * 100;
    const timeSpent = (Date.now() - examSession.startTime.getTime()) / (1000 * 60);

    const result: ExamResult = {
      id: Date.now().toString(),
      examId: examSession.examId,
      userId,
      answers,
      score: Math.round(score),
      percentage: Math.round(percentage),
      timeSpent: Math.round(timeSpent),
      submittedAt: new Date(),
      passed: score >= exam.passingMarks
    };

    // Store result in localStorage (in real app, this would be saved to database via Spring Boot API)
    const results = this.getStoredResults();
    results.push(result);
    localStorage.setItem('examResults', JSON.stringify(results));

    return result;
  }

  static getStoredResults(): ExamResult[] {
    const stored = localStorage.getItem('examResults');
    return stored ? JSON.parse(stored) : [];
  }

  static async getUserResults(userId: string): Promise<ExamResult[]> {
    await new Promise(resolve => setTimeout(resolve, 300));
    return this.getStoredResults().filter(result => result.userId === userId);
  }
}