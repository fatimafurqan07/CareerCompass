import React, { useState } from 'react';
import { ChevronRight, Sparkles, Target, Users, BookOpen, ArrowRight } from 'lucide-react';
import type { UserType } from '../App';

interface LandingPageProps {
  onUserTypeSelect: (type: UserType) => void;
  onUsernameChange: (username: string) => void;
  onPageChange: (page: string) => void;
}

const LandingPage: React.FC<LandingPageProps> = ({
  onUserTypeSelect,
  onUsernameChange,
  onPageChange,
}) => {
  const [selectedUserType, setSelectedUserType] = useState<UserType>(null);
  const [username, setUsername] = useState('');
  const [showWelcome, setShowWelcome] = useState(false);

  const handleUserTypeSelect = (type: UserType) => {
    setSelectedUserType(type);
    onUserTypeSelect(type);
  };

  const handleUsernameSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (username.trim() && selectedUserType) {
      onUsernameChange(username);
      setShowWelcome(true);
      setTimeout(() => {
        onPageChange('career-bank');
      }, 2000);
    }
  };

  const getUserTypeLabel = (type: UserType) => {
    switch (type) {
      case 'student':
        return 'Future Scholar';
      case 'graduate':
        return 'Future Professional';
      case 'professional':
        return 'Career Transformer';
      default:
        return 'Explorer';
    }
  };

  const userTypes = [
    {
      type: 'student' as UserType,
      title: 'Student (Grades 8-12)',
      description: 'Discover your passion and explore future career paths',
      icon: BookOpen,
      color: 'from-green-400 to-blue-500',
    },
    {
      type: 'graduate' as UserType,
      title: 'Graduate (UG/PG)',
      description: 'Navigate your transition from academia to professional life',
      icon: Users,
      color: 'from-blue-400 to-purple-500',
    },
    {
      type: 'professional' as UserType,
      title: 'Working Professional',
      description: 'Transform your career and explore new opportunities',
      icon: Target,
      color: 'from-purple-400 to-pink-500',
    },
  ];

  if (showWelcome && username && selectedUserType) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="text-center animate-fadeIn">
          <div className="w-20 h-20 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full flex items-center justify-center mx-auto mb-6 animate-pulse">
            <Sparkles className="w-10 h-10 text-white" />
          </div>
          <h1 className="text-4xl font-bold text-slate-800 mb-4">
            Welcome, {getUserTypeLabel(selectedUserType)}!
          </h1>
          <p className="text-xl text-slate-600 mb-6">
            Hello {username}, let's discover your perfect career path...
          </p>
          <div className="animate-spin w-8 h-8 border-4 border-blue-200 border-t-blue-600 rounded-full mx-auto"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto">
      {/* Hero Section */}
      <div className="text-center mb-16">
        <div className="inline-flex items-center px-4 py-2 bg-blue-50 rounded-full text-blue-700 text-sm font-medium mb-6 animate-fadeIn">
          <Sparkles className="w-4 h-4 mr-2" />
          Your Career Journey Starts Here
        </div>
        
        <h1 className="text-5xl md:text-7xl font-bold text-slate-800 mb-6 animate-slideUp">
          Career
          <span className="bg-gradient-to-r from-blue-600 via-purple-600 to-blue-800 bg-clip-text text-transparent">
            Compass
          </span>
        </h1>
        
        <p className="text-xl text-slate-600 mb-8 max-w-3xl mx-auto animate-slideUp animation-delay-200">
          Discover your potential, explore career paths, and navigate your journey to success with personalized guidance and comprehensive resources.
        </p>
      </div>

{/* User Type Selection */}
<div className="mb-12">
  <h2 className="text-3xl font-bold text-center text-slate-800 mb-8">
    Choose Your Path
  </h2>
  
  <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
    {userTypes.map((userType, index) => {
      const Icon = userType.icon;
      return (
        <div
          key={userType.type}
          className={`
            relative overflow-hidden rounded-2xl p-8 cursor-pointer transform transition-all duration-300 hover:scale-105 hover:shadow-xl
            ${selectedUserType === userType.type 
              ? 'ring-4 ring-blue-500 shadow-xl' 
              : 'hover:shadow-lg'
            }
            animate-slideUp
          `}
          style={{ animationDelay: `${index * 100}ms` }}
          onClick={() => handleUserTypeSelect(userType.type)}
        >
         
          <div className={`absolute inset-0 bg-gradient-to-br ${userType.color} opacity-25`}></div>
          <div className="relative">
            <div className={`w-16 h-16 bg-gradient-to-r ${userType.color} rounded-xl flex items-center justify-center mb-4`}>
              <Icon className="w-8 h-8 text-white" />
            </div>
            <h3 className="text-xl font-bold text-slate-800 mb-2">
              {userType.title}
            </h3>
            <p className="text-slate-600 text-sm leading-relaxed">
              {userType.description}
            </p>
            {selectedUserType === userType.type && (
              <div className="absolute top-4 right-4">
                <div className="w-6 h-6 bg-blue-500 rounded-full flex items-center justify-center">
                  <ChevronRight className="w-4 h-4 text-white" />
                </div>
              </div>
            )}
          </div>
        </div>
      );
    })}
  </div>

        {/* Username Input */}
        {selectedUserType && (
          <div className="max-w-md mx-auto animate-fadeIn">
            <form onSubmit={handleUsernameSubmit} className="space-y-4">
              <div>
                <label htmlFor="username" className="block text-sm font-medium text-slate-700 mb-2">
                  Enter your name to get started
                </label>
                <input
                  type="text"
                  id="username"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-4 focus:ring-blue-100 focus:border-blue-500 transition-all outline-none"
                  placeholder="Your name"
                  required
                />
              </div>
              <button
                type="submit"
                disabled={!username.trim()}
                className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white py-3 px-6 rounded-xl font-semibold hover:shadow-lg transform hover:scale-[1.02] transition-all disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none flex items-center justify-center space-x-2"
              >
                <span>Begin Your Journey</span>
                <ArrowRight className="w-5 h-5" />
              </button>
            </form>
          </div>
        )}
      </div>

      {/* Features Preview */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
        {[
          { title: 'Career Bank', desc: 'Explore thousands of career paths', icon: '💼' },
          { title: 'Interest Quiz', desc: 'Discover your perfect match', icon: '🧠' },
          { title: 'Success Stories', desc: 'Learn from others\' journeys', icon: '🏆' },
          { title: 'Resources', desc: 'Access expert guidance', icon: '📚' },
        ].map((feature, index) => (
          <div
            key={feature.title}
            className="text-center p-6 rounded-xl bg-white shadow-sm hover:shadow-md transition-shadow animate-slideUp"
            style={{ animationDelay: `${index * 100 + 600}ms` }}
          >
            <div className="text-3xl mb-3">{feature.icon}</div>
            <h3 className="font-semibold text-slate-800 mb-2">{feature.title}</h3>
            <p className="text-sm text-slate-600">{feature.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default LandingPage;