import React from 'react';
import { Header } from '../Layout/Header';
import { QuestionCard } from '../Exam/QuestionCard';
import { ExamResult, Question } from '../../types';
import { CheckCircle, XCircle, Home, RotateCcw } from 'lucide-react';

interface ResultDisplayProps {
  result: ExamResult;
  questions: Question[];
  onBackToDashboard: () => void;
}

export const ResultDisplay: React.FC<ResultDisplayProps> = ({
  result,
  questions,
  onBackToDashboard
}) => {
  const correctAnswers = result.answers.filter(answer => answer.isCorrect).length;
  const totalQuestions = result.answers.length;

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Results Summary */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-8 mb-8">
          <div className="text-center mb-6">
            <div className={`mx-auto h-16 w-16 rounded-full flex items-center justify-center mb-4 ${
              result.passed ? 'bg-green-100' : 'bg-red-100'
            }`}>
              {result.passed ? (
                <CheckCircle className="h-8 w-8 text-green-600" />
              ) : (
                <XCircle className="h-8 w-8 text-red-600" />
              )}
            </div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">
              {result.passed ? 'Congratulations!' : 'Better Luck Next Time'}
            </h1>
            <p className={`text-lg ${result.passed ? 'text-green-600' : 'text-red-600'}`}>
              You {result.passed ? 'passed' : 'failed'} the examination
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-6">
            <div className="text-center p-4 bg-blue-50 rounded-lg">
              <div className="text-2xl font-bold text-blue-600">{result.score}</div>
              <div className="text-sm text-gray-600">Total Score</div>
            </div>
            <div className="text-center p-4 bg-purple-50 rounded-lg">
              <div className="text-2xl font-bold text-purple-600">{result.percentage}%</div>
              <div className="text-sm text-gray-600">Percentage</div>
            </div>
            <div className="text-center p-4 bg-green-50 rounded-lg">
              <div className="text-2xl font-bold text-green-600">{correctAnswers}</div>
              <div className="text-sm text-gray-600">Correct Answers</div>
            </div>
            <div className="text-center p-4 bg-amber-50 rounded-lg">
              <div className="text-2xl font-bold text-amber-600">{result.timeSpent}</div>
              <div className="text-sm text-gray-600">Minutes Spent</div>
            </div>
          </div>

          <div className="bg-gray-100 rounded-full h-4 overflow-hidden mb-6">
            <div
              className={`h-full transition-all duration-1000 ${
                result.passed ? 'bg-green-500' : 'bg-red-500'
              }`}
              style={{ width: `${result.percentage}%` }}
            />
          </div>

          <div className="flex justify-center space-x-4">
            <button
              onClick={onBackToDashboard}
              className="flex items-center px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors duration-200"
            >
              <Home className="h-4 w-4 mr-2" />
              Back to Dashboard
            </button>
          </div>
        </div>

        {/* Detailed Review */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-8">
          <h2 className="text-xl font-semibold text-gray-900 mb-6">Review Your Answers</h2>
          
          <div className="space-y-6">
            {questions.map((question, index) => {
              const userAnswer = result.answers.find(a => a.questionId === question.id);
              const selectedAnswer = userAnswer ? userAnswer.selectedOption : undefined;
              
              return (
                <div key={question.id} className="border-b border-gray-200 pb-6 last:border-b-0">
                  <QuestionCard
                    question={question}
                    questionNumber={index + 1}
                    selectedAnswer={selectedAnswer}
                    onAnswerSelect={() => {}}
                    showResult={true}
                  />
                  
                  <div className="mt-4 p-4 bg-gray-50 rounded-lg">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center">
                        {userAnswer?.isCorrect ? (
                          <CheckCircle className="h-5 w-5 text-green-500 mr-2" />
                        ) : (
                          <XCircle className="h-5 w-5 text-red-500 mr-2" />
                        )}
                        <span className={`font-medium ${
                          userAnswer?.isCorrect ? 'text-green-700' : 'text-red-700'
                        }`}>
                          {userAnswer?.isCorrect ? 'Correct' : 'Incorrect'}
                        </span>
                      </div>
                      
                      {selectedAnswer !== undefined && (
                        <span className="text-sm text-gray-600">
                          Your answer: {String.fromCharCode(65 + selectedAnswer)}
                        </span>
                      )}
                    </div>
                    
                    {!userAnswer?.isCorrect && (
                      <div className="mt-2 text-sm text-gray-600">
                        Correct answer: {String.fromCharCode(65 + question.correctAnswer)}
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};