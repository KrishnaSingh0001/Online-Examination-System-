import React, { useState, useEffect } from 'react';
import { ExamCard } from './ExamCard';
import { ResultsHistory } from './ResultsHistory';
import { Header } from '../Layout/Header';
import { ExamService } from '../../services/ExamService';
import { Exam, ExamResult } from '../../types';
import { useAuth } from '../../context/AuthContext';
import { BookOpen, TrendingUp } from 'lucide-react';

interface DashboardProps {
  onStartExam: (examId: string) => void;
}

export const Dashboard: React.FC<DashboardProps> = ({ onStartExam }) => {
  const [activeTab, setActiveTab] = useState<'exams' | 'results'>('exams');
  const [exams, setExams] = useState<Exam[]>([]);
  const [results, setResults] = useState<ExamResult[]>([]);
  const [loading, setLoading] = useState(true);
  const { user } = useAuth();

  useEffect(() => {
    const loadData = async () => {
      try {
        const [availableExams, userResults] = await Promise.all([
          ExamService.getAvailableExams(),
          user ? ExamService.getUserResults(user.id) : Promise.resolve([])
        ]);
        setExams(availableExams);
        setResults(userResults);
      } catch (error) {
        console.error('Error loading dashboard data:', error);
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, [user]);

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Header />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="animate-pulse">
            <div className="h-8 bg-gray-300 rounded w-1/4 mb-8"></div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[1, 2, 3].map((i) => (
                <div key={i} className="bg-white p-6 rounded-xl shadow-sm">
                  <div className="h-6 bg-gray-300 rounded mb-4"></div>
                  <div className="h-4 bg-gray-200 rounded mb-6"></div>
                  <div className="h-10 bg-gray-300 rounded"></div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-gray-900 mb-2">
            Welcome back, {user?.username}!
          </h1>
          <p className="text-gray-600">Choose an exam to get started or review your results</p>
        </div>

        <div className="mb-6">
          <nav className="flex space-x-8">
            <button
              onClick={() => setActiveTab('exams')}
              className={`flex items-center px-3 py-2 text-sm font-medium rounded-lg transition-colors duration-200 ${
                activeTab === 'exams'
                  ? 'bg-blue-100 text-blue-700'
                  : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
              }`}
            >
              <BookOpen className="h-4 w-4 mr-2" />
              Available Exams
            </button>
            <button
              onClick={() => setActiveTab('results')}
              className={`flex items-center px-3 py-2 text-sm font-medium rounded-lg transition-colors duration-200 ${
                activeTab === 'results'
                  ? 'bg-blue-100 text-blue-700'
                  : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
              }`}
            >
              <TrendingUp className="h-4 w-4 mr-2" />
              My Results
            </button>
          </nav>
        </div>

        {activeTab === 'exams' ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {exams.map((exam) => (
              <ExamCard
                key={exam.id}
                exam={exam}
                onStartExam={onStartExam}
              />
            ))}
          </div>
        ) : (
          <ResultsHistory results={results} />
        )}
      </div>
    </div>
  );
};