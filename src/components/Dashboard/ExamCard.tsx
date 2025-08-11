import React from 'react';
import { Clock, BookOpen, Award, Users } from 'lucide-react';
import { Exam } from '../../types';

interface ExamCardProps {
  exam: Exam;
  onStartExam: (examId: string) => void;
}

export const ExamCard: React.FC<ExamCardProps> = ({ exam, onStartExam }) => {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 hover:shadow-md transition-all duration-200 hover:scale-[1.02]">
      <div className="flex items-start justify-between mb-4">
        <div>
          <h3 className="text-lg font-semibold text-gray-900 mb-2">{exam.title}</h3>
          <p className="text-gray-600 text-sm">{exam.description}</p>
        </div>
        <div className="bg-blue-100 p-2 rounded-lg">
          <BookOpen className="h-5 w-5 text-blue-600" />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4 mb-6">
        <div className="flex items-center text-sm text-gray-600">
          <Clock className="h-4 w-4 mr-2 text-amber-500" />
          <span>{exam.duration} minutes</span>
        </div>
        <div className="flex items-center text-sm text-gray-600">
          <Users className="h-4 w-4 mr-2 text-green-500" />
          <span>{exam.questions.length} questions</span>
        </div>
        <div className="flex items-center text-sm text-gray-600">
          <Award className="h-4 w-4 mr-2 text-purple-500" />
          <span>{exam.totalMarks} marks</span>
        </div>
        <div className="flex items-center text-sm text-gray-600">
          <span className="text-blue-600">Pass: {exam.passingMarks} marks</span>
        </div>
      </div>

      <button
        onClick={() => onStartExam(exam.id)}
        className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 px-4 rounded-lg transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
      >
        Start Exam
      </button>
    </div>
  );
};