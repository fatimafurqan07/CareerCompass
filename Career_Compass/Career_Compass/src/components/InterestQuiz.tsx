import React, { useState } from 'react';
import { Brain, CheckCircle, XCircle, RotateCcw, ArrowRight } from 'lucide-react';
import type { UserType } from '../App';

interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  category: string;
}

interface QuizResult {
  category: string;
  score: number;
  recommendations: string[];
}

interface InterestQuizProps {
  userType: UserType;
}

const InterestQuiz: React.FC<InterestQuizProps> = ({ userType }) => {
  const [selectedInterest, setSelectedInterest] = useState<string>('');
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<{ [key: string]: number }>({});
  const [showResults, setShowResults] = useState(false);
  const [quizStarted, setQuizStarted] = useState(false);

  const interests = [
    'Technology & Innovation',
    'Healthcare & Life Sciences',
    'Business & Finance',
    'Arts & Creative',
    'Education & Social Impact',
    'Engineering & Design',
    'Media & Communication'
  ];

  const getQuestionsForInterest = (interest: string): QuizQuestion[] => {
    const questionSets: { [key: string]: QuizQuestion[] } = {
      'Technology & Innovation': [
        {
          id: '1',
          question: 'How do you feel about solving complex logical problems?',
          options: ['Love it, gives me energy', 'Enjoy it occasionally', 'Prefer simpler tasks', 'Avoid when possible'],
          category: 'problem-solving'
        },
        {
          id: '2',
          question: 'What interests you most about technology?',
          options: ['Creating new software', 'Understanding how systems work', 'Using tech to solve real problems', 'Teaching others about technology'],
          category: 'tech-focus'
        },
        {
          id: '3',
          question: 'In a team project, you typically:',
          options: ['Lead the technical implementation', 'Research and analyze options', 'Coordinate between team members', 'Present findings to stakeholders'],
          category: 'work-style'
        },
        {
          id: '4',
          question: 'What motivates you most in work?',
          options: ['Building innovative solutions', 'Continuous learning', 'Helping others succeed', 'Financial rewards'],
          category: 'motivation'
        },
        {
          id: '5',
          question: 'How do you prefer to work?',
          options: ['Independently on challenging projects', 'In small collaborative teams', 'With direct client interaction', 'In structured environments'],
          category: 'environment'
        }
      ],
      'Healthcare & Life Sciences': [
        {
          id: '1',
          question: 'What draws you most to healthcare?',
          options: ['Helping people directly', 'Scientific research', 'Medical technology', 'Health policy and systems'],
          category: 'healthcare-focus'
        },
        {
          id: '2',
          question: 'How do you handle stressful situations?',
          options: ['Stay calm and focused', 'Work well under pressure', 'Need time to process', 'Prefer to avoid stress'],
          category: 'stress-tolerance'
        },
        {
          id: '3',
          question: 'What type of impact do you want to make?',
          options: ['Direct patient care', 'Medical breakthroughs', 'Community health', 'Healthcare innovation'],
          category: 'impact-type'
        },
        {
          id: '4',
          question: 'Your ideal work environment is:',
          options: ['Hospital or clinic', 'Research laboratory', 'Community settings', 'Corporate healthcare'],
          category: 'environment'
        },
        {
          id: '5',
          question: 'How important is work-life balance?',
          options: ['Very important', 'Somewhat important', 'Career comes first', 'Need flexibility'],
          category: 'work-life'
        }
      ]
    };

    return questionSets[interest] || questionSets['Technology & Innovation'];
  };

  const calculateResults = (): QuizResult[] => {
    const questions = getQuestionsForInterest(selectedInterest);
    const categoryScores: { [key: string]: number } = {};

    questions.forEach((question) => {
      const answer = answers[question.id] || 0;
      categoryScores[question.category] = (categoryScores[question.category] || 0) + answer;
    });

    const recommendations = getRecommendations(selectedInterest, categoryScores);

    return [{
      category: selectedInterest,
      score: Object.values(categoryScores).reduce((sum, score) => sum + score, 0),
      recommendations
    }];
  };

  const getRecommendations = (interest: string, scores: { [key: string]: number }): string[] => {
    const recommendationSets: { [key: string]: { [key: string]: string[] } } = {
      'Technology & Innovation': {
        high: ['Software Engineer', 'Data Scientist', 'Product Manager', 'Tech Startup Founder'],
        medium: ['UX Designer', 'Systems Analyst', 'IT Consultant', 'Tech Sales'],
        low: ['Technical Support', 'Computer Technician', 'Digital Marketing', 'Tech Writer']
      },
      'Healthcare & Life Sciences': {
        high: ['Physician', 'Surgeon', 'Research Scientist', 'Public Health Director'],
        medium: ['Nurse Practitioner', 'Physical Therapist', 'Medical Technologist', 'Health Administrator'],
        low: ['Medical Assistant', 'Pharmacy Technician', 'Health Educator', 'Medical Records Specialist']
      }
    };

    const totalScore = Object.values(scores).reduce((sum, score) => sum + score, 0);
    const avgScore = totalScore / Object.keys(scores).length;

    let level = 'low';
    if (avgScore >= 3) level = 'high';
    else if (avgScore >= 2) level = 'medium';

    return recommendationSets[interest]?.[level] || recommendationSets['Technology & Innovation'][level];
  };

  const handleAnswerSelect = (answerIndex: number) => {
    const questions = getQuestionsForInterest(selectedInterest);
    const questionId = questions[currentQuestion].id;
    
    setAnswers(prev => ({
      ...prev,
      [questionId]: answerIndex + 1
    }));

    if (currentQuestion < questions.length - 1) {
      setTimeout(() => {
        setCurrentQuestion(prev => prev + 1);
      }, 500);
    } else {
      setTimeout(() => {
        setShowResults(true);
      }, 500);
    }
  };

  const resetQuiz = () => {
    setCurrentQuestion(0);
    setAnswers({});
    setShowResults(false);
    setQuizStarted(false);
    setSelectedInterest('');
  };

  const startQuiz = () => {
    if (selectedInterest) {
      setQuizStarted(true);
    }
  };

  if (!selectedInterest) {
    return (
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-8">
        
          <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-gradient-to-r from-blue-500 to-purple-600 shadow-lg flex items-center justify-center ">
            <Brain className="w-10 h-10 text-white" />
          </div>
          <h1 className="text-3xl font-bold text-slate-800 mb-4">Interest-Based Quiz</h1>
          <p className="text-slate-600 mb-8">
            Discover career paths that match your interests and personality. 
            {userType === 'student' && ' Perfect for exploring your future possibilities!'}
            {userType === 'graduate' && ' Find the right career direction for your next step.'}
            {userType === 'professional' && ' Explore new career opportunities that align with your interests.'}
          </p>
        </div>

        <div className="bg-white rounded-xl shadow-sm p-8 border border-gray-100">
          <h2 className="text-xl font-semibold text-slate-800 mb-6">Select your area of interest:</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {interests.map((interest) => (
              <button
                key={interest}
                onClick={() => setSelectedInterest(interest)}
                className="p-4 text-left rounded-lg border border-gray-200 hover:border-blue-300 hover:bg-blue-50 transition-all group"
              >
                <h3 className="font-medium text-slate-800 group-hover:text-blue-700">
                  {interest}
                </h3>
              </button>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (showResults) {
    const results = calculateResults();
    const result = results[0];

    return (
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-8">
          <CheckCircle className="w-16 h-16 text-green-600 mx-auto mb-4" />
          <h1 className="text-3xl font-bold text-slate-800 mb-4">Your Results</h1>
          <p className="text-slate-600">Based on your responses to the {selectedInterest} quiz</p>
        </div>

        <div className="bg-white rounded-xl shadow-sm p-8 border border-gray-100 mb-6">
          <div className="text-center mb-8">
            <div className="w-24 h-24 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-3xl font-bold text-white">{result.score}</span>
            </div>
            <h2 className="text-2xl font-bold text-slate-800 mb-2">Interest Match Score</h2>
            <p className="text-slate-600">Out of {getQuestionsForInterest(selectedInterest).length * 4} possible points</p>
          </div>

          <div>
            <h3 className="text-xl font-semibold text-slate-800 mb-4">Recommended Career Paths:</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {result.recommendations.map((career, index) => (
                <div
                  key={career}
                  className="p-4 bg-gradient-to-r from-blue-50 to-purple-50 rounded-lg border border-blue-100"
                >
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center text-white font-bold text-sm">
                      {index + 1}
                    </div>
                    <h4 className="font-medium text-slate-800">{career}</h4>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-8 p-4 bg-yellow-50 rounded-lg border border-yellow-200">
            <h4 className="font-semibold text-yellow-800 mb-2">💡 Next Steps:</h4>
            <ul className="text-sm text-yellow-700 space-y-1">
              <li>• Research these career paths in our Career Bank</li>
              <li>• Explore relevant educational programs</li>
              <li>• Connect with professionals in these fields</li>
              <li>• Consider internships or job shadowing opportunities</li>
            </ul>
          </div>

          <div className="mt-6 flex justify-center">
            <button
              onClick={resetQuiz}
              className="flex items-center space-x-2 px-6 py-3 bg-slate-600 text-white rounded-lg hover:bg-slate-700 transition-colors"
            >
              <RotateCcw className="w-5 h-5" />
              <span>Take Another Quiz</span>
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (quizStarted) {
    const questions = getQuestionsForInterest(selectedInterest);
    const question = questions[currentQuestion];
    const progress = ((currentQuestion + 1) / questions.length) * 100;

    return (
      <div className="max-w-3xl mx-auto">
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <h1 className="text-2xl font-bold text-slate-800">{selectedInterest} Quiz</h1>
            <span className="text-sm text-slate-600">
              {currentQuestion + 1} of {questions.length}
            </span>
          </div>
          
          <div className="w-full bg-gray-200 rounded-full h-2 mb-6">
            <div 
              className="bg-blue-600 h-2 rounded-full transition-all duration-500"
              style={{ width: `${progress}%` }}
            ></div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm p-8 border border-gray-100">
          <h2 className="text-xl font-semibold text-slate-800 mb-6">
            {question.question}
          </h2>

          <div className="space-y-4">
            {question.options.map((option, index) => (
              <button
                key={index}
                onClick={() => handleAnswerSelect(index)}
                className="w-full p-4 text-left rounded-lg border border-gray-200 hover:border-blue-300 hover:bg-blue-50 transition-all group"
              >
                <div className="flex items-center justify-between">
                  <span className="text-slate-700 group-hover:text-blue-700">
                    {option}
                  </span>
                  <ArrowRight className="w-5 h-5 text-slate-400 group-hover:text-blue-600 opacity-0 group-hover:opacity-100 transition-all" />
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto">
      <div className="text-center mb-8">
        <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-gradient-to-r from-blue-500 to-purple-600 shadow-lg flex items-center justify-center ">
          <Brain className="w-10 h-10 text-white" />
        </div>
        <h1 className="text-3xl font-bold text-slate-800 mb-4">Ready to Start?</h1>
        <p className="text-slate-600 mb-8">
          You've selected <strong>{selectedInterest}</strong>. This quiz will help us understand your preferences and suggest the best career paths for you.
        </p>
      </div>

      <div className="bg-white rounded-xl shadow-sm p-8 border border-gray-100 text-center">
        <h2 className="text-xl font-semibold text-slate-800 mb-4">Quiz Overview</h2>
        <ul className="text-slate-600 mb-8 space-y-2">
          <li>• {getQuestionsForInterest(selectedInterest).length} carefully crafted questions</li>
          <li>• Takes approximately 3-5 minutes</li>
          <li>• Personalized career recommendations</li>
          <li>• No right or wrong answers</li>
        </ul>

        <button
          onClick={startQuiz}
          className="inline-flex items-center space-x-2 px-8 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg font-semibold hover:shadow-lg transform hover:scale-105 transition-all"
        >
          <span>Begin Quiz</span>
          <ArrowRight className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
};

export default InterestQuiz;
