import React from 'react';
import { CheckCircle, XCircle, Clock, Calendar } from 'lucide-react';
import { ExamResult } from '../../types';

interface ResultsHistoryProps {
  results: ExamResult[];
}

export const ResultsHistory: React.FC<ResultsHistoryProps> = ({ results }) => {
  if (results.length === 0) {
    return (
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-8 text-center">
        <div className="mx-auto h-16 w-16 bg-gray-100 rounded-full flex items-center justify-center mb-4">
          <Clock className="h-8 w-8 text-gray-400" />
        </div>
        <h3 className="text-lg font-semibold text-gray-900 mb-2">No exam results yet</h3>
        <p className="text-gray-600">Take your first exam to see results here</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {results.map((result) => (
        <div key={result.id} className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-start justify-between">
            <div className="flex-1">
              <div className="flex items-center mb-2">
                <h3 className="text-lg font-semibold text-gray-900 mr-3">
                  Exam Result
                </h3>
                {result.passed ? (
                  <CheckCircle className="h-5 w-5 text-green-500" />
                ) : (
                  <XCircle className="h-5 w-5 text-red-500" />
                )}
              </div>
              
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                <div>
                  <span className="text-gray-600">Score:</span>
                  <div className="font-semibold text-gray-900">
                    {result.score} / {result.answers.length * 10}
                  </div>
                </div>
                
                <div>
                  <span className="text-gray-600">Percentage:</span>
                  <div className={`font-semibold ${result.passed ? 'text-green-600' : 'text-red-600'}`}>
                    {result.percentage}%
                  </div>
                </div>
                
                <div>
                  <span className="text-gray-600">Time Spent:</span>
                  <div className="font-semibold text-gray-900">
                    {result.timeSpent} min
                  </div>
                </div>
                
                <div>
                  <span className="text-gray-600">Date:</span>
                  <div className="font-semibold text-gray-900 flex items-center">
                    <Calendar className="h-4 w-4 mr-1" />
                    {new Date(result.submittedAt).toLocaleDateString()}
                  </div>
                </div>
              </div>

              <div className="mt-4">
                <div className="bg-gray-100 rounded-full h-2 overflow-hidden">
                  <div
                    className={`h-full rounded-full transition-all duration-500 ${
                      result.passed ? 'bg-green-500' : 'bg-red-500'
                    }`}
                    style={{ width: `${result.percentage}%` }}
                  />
                </div>
              </div>
            </div>

            <div className={`ml-4 px-3 py-1 rounded-full text-sm font-medium ${
              result.passed
                ? 'bg-green-100 text-green-800'
                : 'bg-red-100 text-red-800'
            }`}>
              {result.passed ? 'Passed' : 'Failed'}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};