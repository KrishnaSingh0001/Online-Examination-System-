import React from 'react';
import { Question } from '../../types';

interface QuestionCardProps {
  question: Question;
  questionNumber: number;
  selectedAnswer?: number;
  onAnswerSelect: (optionIndex: number) => void;
  showResult?: boolean;
}

export const QuestionCard: React.FC<QuestionCardProps> = ({
  question,
  questionNumber,
  selectedAnswer,
  onAnswerSelect,
  showResult = false
}) => {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
      <div className="mb-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold text-gray-900">
            Question {questionNumber}
          </h2>
          <span className={`px-3 py-1 rounded-full text-sm font-medium ${
            question.difficulty === 'easy'
              ? 'bg-green-100 text-green-800'
              : question.difficulty === 'medium'
              ? 'bg-yellow-100 text-yellow-800'
              : 'bg-red-100 text-red-800'
          }`}>
            {question.difficulty}
          </span>
        </div>
        <p className="text-gray-900 text-base leading-relaxed">{question.text}</p>
      </div>

      <div className="space-y-3">
        {question.options.map((option, index) => {
          let buttonClass = "w-full p-4 text-left border border-gray-300 rounded-lg hover:bg-gray-50 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-blue-500";
          
          if (showResult) {
            if (index === question.correctAnswer) {
              buttonClass = "w-full p-4 text-left border-2 border-green-500 bg-green-50 text-green-900 rounded-lg";
            } else if (selectedAnswer === index && index !== question.correctAnswer) {
              buttonClass = "w-full p-4 text-left border-2 border-red-500 bg-red-50 text-red-900 rounded-lg";
            } else {
              buttonClass = "w-full p-4 text-left border border-gray-300 bg-gray-50 text-gray-600 rounded-lg";
            }
          } else if (selectedAnswer === index) {
            buttonClass = "w-full p-4 text-left border-2 border-blue-500 bg-blue-50 text-blue-900 rounded-lg";
          }

          return (
            <button
              key={index}
              onClick={() => !showResult && onAnswerSelect(index)}
              disabled={showResult}
              className={buttonClass}
            >
              <div className="flex items-center">
                <span className="w-8 h-8 rounded-full border-2 border-current flex items-center justify-center text-sm font-medium mr-3">
                  {String.fromCharCode(65 + index)}
                </span>
                <span>{option}</span>
              </div>
            </button>
          );
        })}
      </div>

      {showResult && (
        <div className="mt-4 p-4 bg-gray-50 rounded-lg">
          <p className="text-sm text-gray-600">
            <strong>Category:</strong> {question.category}
          </p>
        </div>
      )}
    </div>
  );
};