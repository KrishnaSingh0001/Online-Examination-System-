import React from 'react';
import { Send } from 'lucide-react';
import { Question } from '../../types';

interface QuestionNavigationProps {
  questions: Question[];
  currentQuestionIndex: number;
  answeredQuestions: Set<string>;
  onQuestionSelect: (index: number) => void;
  onSubmitExam: () => void;
}

export const QuestionNavigation: React.FC<QuestionNavigationProps> = ({
  questions,
  currentQuestionIndex,
  answeredQuestions,
  onQuestionSelect,
  onSubmitExam
}) => {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
      <h3 className="text-lg font-semibold text-gray-900 mb-4">Question Navigation</h3>
      
      <div className="grid grid-cols-5 gap-2 mb-6">
        {questions.map((question, index) => {
          const isAnswered = answeredQuestions.has(question.id);
          const isCurrent = index === currentQuestionIndex;
          
          let buttonClass = "w-10 h-10 rounded-lg text-sm font-medium transition-all duration-200 ";
          
          if (isCurrent) {
            buttonClass += "bg-blue-600 text-white";
          } else if (isAnswered) {
            buttonClass += "bg-green-100 text-green-800 hover:bg-green-200";
          } else {
            buttonClass += "bg-gray-100 text-gray-600 hover:bg-gray-200";
          }

          return (
            <button
              key={question.id}
              onClick={() => onQuestionSelect(index)}
              className={buttonClass}
            >
              {index + 1}
            </button>
          );
        })}
      </div>

      <div className="mb-4">
        <div className="flex items-center justify-between text-sm text-gray-600 mb-2">
          <span>Answered</span>
          <span>{answeredQuestions.size} / {questions.length}</span>
        </div>
        <div className="bg-gray-200 rounded-full h-2">
          <div
            className="bg-green-500 h-2 rounded-full transition-all duration-300"
            style={{ width: `${(answeredQuestions.size / questions.length) * 100}%` }}
          />
        </div>
      </div>

      <div className="space-y-2 mb-6">
        <div className="flex items-center text-sm">
          <div className="w-4 h-4 bg-blue-600 rounded mr-3"></div>
          <span className="text-gray-600">Current Question</span>
        </div>
        <div className="flex items-center text-sm">
          <div className="w-4 h-4 bg-green-100 border border-green-300 rounded mr-3"></div>
          <span className="text-gray-600">Answered</span>
        </div>
        <div className="flex items-center text-sm">
          <div className="w-4 h-4 bg-gray-100 border border-gray-300 rounded mr-3"></div>
          <span className="text-gray-600">Not Answered</span>
        </div>
      </div>

      <button
        onClick={onSubmitExam}
        className="w-full flex items-center justify-center px-4 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors duration-200 font-medium"
      >
        <Send className="h-4 w-4 mr-2" />
        Submit Exam
      </button>
    </div>
  );
};