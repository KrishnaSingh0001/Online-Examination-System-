import React from 'react';
import { LogOut, User, Clock } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

interface HeaderProps {
  showTimer?: boolean;
  timeLeft?: string;
}

export const Header: React.FC<HeaderProps> = ({ showTimer, timeLeft }) => {
  const { user, logout } = useAuth();

  return (
    <header className="bg-white shadow-sm border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center">
            <h1 className="text-xl font-bold text-gray-900">Online Examination System</h1>
          </div>

          <div className="flex items-center space-x-4">
            {showTimer && timeLeft && (
              <div className="flex items-center bg-amber-100 text-amber-800 px-3 py-2 rounded-lg">
                <Clock className="h-4 w-4 mr-2" />
                <span className="font-mono font-bold">{timeLeft}</span>
              </div>
            )}
            
            <div className="flex items-center text-gray-700">
              <User className="h-4 w-4 mr-2" />
              <span className="font-medium">{user?.username}</span>
            </div>

            <button
              onClick={logout}
              className="flex items-center text-gray-600 hover:text-red-600 transition-colors duration-200"
            >
              <LogOut className="h-4 w-4 mr-1" />
              <span>Logout</span>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};