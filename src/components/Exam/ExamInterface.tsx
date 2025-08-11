import React, { useState, useEffect } from 'react';
import { Header } from '../Layout/Header';
import { QuestionCard } from './QuestionCard';
import { QuestionNavigation } from './QuestionNavigation';
import { ExamService } from '../../services/ExamService';
import { useAuth } from '../../context/AuthContext';
import { useTimer } from '../../hooks/useTimer';
import { Exam, ExamSession } from '../../types';
import { ArrowLeft, ArrowRight, Send, AlertTriangle } from 'lucide-react';

interface ExamInterfaceProps {
  examId: string;
  onExamComplete: (result: any) => void;
  onBackToDashboard: () => void;
}

export const ExamInterface: React.FC<ExamInterfaceProps> = ({
  examId,
  onExamComplete,
  onBackToDashboard
}) => {
  const [exam, setExam] = useState<Exam | null>(null);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [showSubmitConfirm, setShowSubmitConfirm] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { user } = useAuth();

  const handleTimeUp = async () => {
    if (exam && user) {
      await submitExam();
    }
  };

  const { formattedTime, stopTimer } = useTimer(exam?.duration || 30, handleTimeUp);

  useEffect(() => {
    const loadExam = async () => {
      const examData = await ExamService.getExamById(examId);
      if (examData) {
        setExam(examData);
        
        // Load saved session if exists
        const savedSession = localStorage.getItem('examSession');
        if (savedSession) {
          const session: ExamSession = JSON.parse(savedSession);
          if (session.examId === examId && !session.isSubmitted) {
            setCurrentQuestionIndex(session.currentQuestionIndex);
            setAnswers(session.answers);
          }
        }
      }
    };

    loadExam();
  }, [examId]);

  // Save session to localStorage whenever answers change
  useEffect(() => {
    if (exam) {
      const session: ExamSession = {
        examId,
        startTime: new Date(),
        endTime: new Date(Date.now() + exam.duration * 60 * 1000),
        currentQuestionIndex,
        answers,
        isSubmitted: false
      };
      localStorage.setItem('examSession', JSON.stringify(session));
    }
  }, [examId, currentQuestionIndex, answers, exam]);

  const submitExam = async () => {
    if (!exam || !user) return;

    setIsSubmitting(true);
    stopTimer();

    try {
      const session: ExamSession = {
        examId,
        startTime: new Date(Date.now() - (exam.duration * 60 * 1000)),
        endTime: new Date(),
        currentQuestionIndex,
        answers,
        isSubmitted: true
      };

      const result = await ExamService.submitExam(session, user.id);
      localStorage.removeItem('examSession');
      onExamComplete(result);
    } catch (error) {
      console.error('Error submitting exam:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleAnswerSelect = (optionIndex: number) => {
    if (!exam) return;
    
    const currentQuestion = exam.questions[currentQuestionIndex];
    setAnswers(prev => ({
      ...prev,
      [currentQuestion.id]: optionIndex
    }));
  };

  const handleNextQuestion = () => {
    if (exam && currentQuestionIndex < exam.questions.length - 1) {
      setCurrentQuestionIndex(prev => prev + 1);
    }
  };

  const handlePreviousQuestion = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(prev => prev - 1);
    }
  };

  const handleQuestionNavigation = (index: number) => {
    setCurrentQuestionIndex(index);
  };

  const getAnsweredQuestionsCount = () => {
    return Object.keys(answers).length;
  };

  if (!exam) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading exam...</p>
        </div>
      </div>
    );
  }

  const currentQuestion = exam.questions[currentQuestionIndex];
  const progress = ((currentQuestionIndex + 1) / exam.questions.length) * 100;

  return (
    <div className="min-h-screen bg-gray-50">
      <Header showTimer timeLeft={formattedTime} />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="mb-6">
          <div className="flex items-center justify-between mb-4">
            <h1 className="text-2xl font-bold text-gray-900">{exam.title}</h1>
            <div className="text-sm text-gray-600">
              {getAnsweredQuestionsCount()} of {exam.questions.length} questions answered
            </div>
          </div>
          
          <div className="bg-gray-200 rounded-full h-2 overflow-hidden">
            <div
              className="bg-blue-600 h-full transition-all duration-300 ease-out"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          <div className="lg:col-span-3">
            <QuestionCard
              question={currentQuestion}
              questionNumber={currentQuestionIndex + 1}
              selectedAnswer={answers[currentQuestion.id]}
              onAnswerSelect={handleAnswerSelect}
            />

            <div className="flex items-center justify-between mt-6">
              <button
                onClick={handlePreviousQuestion}
                disabled={currentQuestionIndex === 0}
                className="flex items-center px-4 py-2 text-gray-600 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors duration-200"
              >
                <ArrowLeft className="h-4 w-4 mr-2" />
                Previous
              </button>

              <div className="flex space-x-3">
                {currentQuestionIndex === exam.questions.length - 1 ? (
                  <button
                    onClick={() => setShowSubmitConfirm(true)}
                    className="flex items-center px-6 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors duration-200"
                  >
                    <Send className="h-4 w-4 mr-2" />
                    Submit Exam
                  </button>
                ) : (
                  <button
                    onClick={handleNextQuestion}
                    className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors duration-200"
                  >
                    Next
                    <ArrowRight className="h-4 w-4 ml-2" />
                  </button>
                )}
              </div>
            </div>
          </div>

          <div className="lg:col-span-1">
            <QuestionNavigation
              questions={exam.questions}
              currentQuestionIndex={currentQuestionIndex}
              answeredQuestions={new Set(Object.keys(answers))}
              onQuestionSelect={handleQuestionNavigation}
              onSubmitExam={() => setShowSubmitConfirm(true)}
            />
          </div>
        </div>
      </div>

      {/* Submit Confirmation Modal */}
      {showSubmitConfirm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl p-6 max-w-md w-full mx-4">
            <div className="flex items-center mb-4">
              <AlertTriangle className="h-6 w-6 text-amber-500 mr-3" />
              <h3 className="text-lg font-semibold text-gray-900">Submit Exam</h3>
            </div>
            
            <p className="text-gray-600 mb-4">
              You have answered {getAnsweredQuestionsCount()} out of {exam.questions.length} questions. 
              Are you sure you want to submit your exam?
            </p>
            
            <p className="text-sm text-gray-500 mb-6">
              Once submitted, you cannot make any changes to your answers.
            </p>

            <div className="flex space-x-3">
              <button
                onClick={() => setShowSubmitConfirm(false)}
                disabled={isSubmitting}
                className="flex-1 px-4 py-2 text-gray-700 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors duration-200 disabled:opacity-50"
              >
                Cancel
              </button>
              <button
                onClick={submitExam}
                disabled={isSubmitting}
                className="flex-1 px-4 py-2 bg-red-600 text-white hover:bg-red-700 rounded-lg transition-colors duration-200 disabled:opacity-50"
              >
                {isSubmitting ? 'Submitting...' : 'Submit'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};