import React, { useState } from 'react';
import { AuthProvider, useAuth } from './context/AuthContext';
import { LoginForm } from './components/Auth/LoginForm';
import { Dashboard } from './components/Dashboard/Dashboard';
import { ExamInterface } from './components/Exam/ExamInterface';
import { ResultDisplay } from './components/Results/ResultDisplay';
import { ExamService } from './services/ExamService';
import { ExamResult } from './types';

type AppState = 'dashboard' | 'exam' | 'results';

function AppContent() {
  const { isAuthenticated } = useAuth();
  const [appState, setAppState] = useState<AppState>('dashboard');
  const [currentExamId, setCurrentExamId] = useState<string | null>(null);
  const [examResult, setExamResult] = useState<ExamResult | null>(null);
  const [examQuestions, setExamQuestions] = useState<any[]>([]);

  const handleStartExam = (examId: string) => {
    setCurrentExamId(examId);
    setAppState('exam');
  };

  const handleExamComplete = async (result: ExamResult) => {
    setExamResult(result);
    
    // Load exam questions for review
    const exam = await ExamService.getExamById(result.examId);
    if (exam) {
      setExamQuestions(exam.questions);
    }
    
    setAppState('results');
  };

  const handleBackToDashboard = () => {
    setAppState('dashboard');
    setCurrentExamId(null);
    setExamResult(null);
    setExamQuestions([]);
  };

  if (!isAuthenticated) {
    return <LoginForm />;
  }

  switch (appState) {
    case 'exam':
      return currentExamId ? (
        <ExamInterface
          examId={currentExamId}
          onExamComplete={handleExamComplete}
          onBackToDashboard={handleBackToDashboard}
        />
      ) : (
        <Dashboard onStartExam={handleStartExam} />
      );

    case 'results':
      return examResult && examQuestions.length > 0 ? (
        <ResultDisplay
          result={examResult}
          questions={examQuestions}
          onBackToDashboard={handleBackToDashboard}
        />
      ) : (
        <Dashboard onStartExam={handleStartExam} />
      );

    default:
      return <Dashboard onStartExam={handleStartExam} />;
  }
}

function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}

export default App;