import React, { useState } from 'react';
import { Trophy, Filter, ChevronRight } from 'lucide-react';
import type { UserType } from '../App';

interface SuccessStory {
  id: string;
  name: string;
  currentRole: string;
  company: string;
  domain: string;
  image: string;
  journey: string;
  keyMilestones: string[];
  advice: string;
  education: string;
  yearsExperience: number;
}

interface SuccessStoriesProps {
  userType: UserType;
}

const SuccessStories: React.FC<SuccessStoriesProps> = ({ userType }) => {
  const [selectedDomain, setSelectedDomain] = useState('all');
  const [expandedStory, setExpandedStory] = useState<string | null>(null);

  const successStories: SuccessStory[] = [
    {
      id: '1',
      name: 'Sarah Chen',
      currentRole: 'Senior Software Engineer',
      company: 'Google',
      domain: 'Technology',
      image: '👩‍💻',
      journey: 'Started as a self-taught programmer while working in retail. Completed a coding bootcamp, worked at two startups, and eventually landed at Google after 5 years of dedicated learning and growth.',
      keyMilestones: [
        'Self-taught programming basics in 6 months',
        'Completed Full-Stack Web Development bootcamp',
        'First developer job at local startup (Junior Developer)',
        'Promoted to Mid-level at second startup',
        'Joined Google as Senior Software Engineer'
      ],
      advice: 'Never stop learning and building projects. The tech industry values skills over degrees. Focus on solving real problems and contributing to open source.',
      education: 'High School Diploma + Coding Bootcamp',
      yearsExperience: 5
    },
    {
      id: '2',
      name: 'Dr. Michael Rodriguez',
      currentRole: 'Emergency Medicine Physician',
      company: 'Mayo Clinic',
      domain: 'Healthcare',
      image: '👨‍⚕️',
      journey: 'From pre-med student to emergency medicine physician. Overcame academic challenges in medical school, completed residency training, and now saves lives daily while mentoring young doctors.',
      keyMilestones: [
        'Graduated cum laude with Biology degree',
        'Scored 515 on MCAT after second attempt',
        'Completed Medical School in 4 years',
        '3-year Emergency Medicine Residency',
        'Board certification and hiring at Mayo Clinic'
      ],
      advice: 'Medicine requires dedication and resilience. Focus on why you want to help people, not just the prestige. Find mentors and never hesitate to ask for help.',
      education: 'MD from Johns Hopkins School of Medicine',
      yearsExperience: 8
    },
    {
      id: '3',
      name: 'Jennifer Park',
      currentRole: 'Creative Director',
      company: 'Adobe',
      domain: 'Design',
      image: '🎨',
      journey: 'Graphic design graduate who started freelancing, built a strong portfolio, worked at several agencies, and eventually became Creative Director at Adobe, leading design for major product launches.',
      keyMilestones: [
        'BFA in Graphic Design from Art Center',
        '2 years freelancing and building portfolio',
        'Designer at boutique agency',
        'Senior Designer at major advertising firm',
        'Creative Director at Adobe'
      ],
      advice: 'Your portfolio is everything in design. Show your process, not just final products. Stay curious about new tools and trends, but master the fundamentals first.',
      education: 'BFA in Graphic Design',
      yearsExperience: 10
    },
    {
      id: '4',
      name: 'David Kim',
      currentRole: 'Investment Director',
      company: 'Goldman Sachs',
      domain: 'Finance',
      image: '💼',
      journey: 'Economics major who started as an analyst, worked 80-hour weeks, earned his CFA charter, and climbed the ranks to become an Investment Director managing billion-dollar portfolios.',
      keyMilestones: [
        'Economics degree from Wharton',
        'Summer internship at regional bank',
        'Analyst at Goldman Sachs',
        'Earned CFA Charter',
        'Promoted to Investment Director'
      ],
      advice: 'Finance is demanding but rewarding. Develop strong analytical skills, build relationships, and always stay on top of market trends. Work-life balance improves as you advance.',
      education: 'BS in Economics from Wharton',
      yearsExperience: 12
    },
    {
      id: '5',
      name: 'Lisa Thompson',
      currentRole: 'Principal Engineer',
      company: 'Tesla',
      domain: 'Engineering',
      image: '⚡',
      journey: 'Mechanical engineering graduate passionate about sustainable technology. Started in aerospace, transitioned to automotive, and now leads battery technology development at Tesla.',
      keyMilestones: [
        'MS in Mechanical Engineering from Stanford',
        'Engineer at SpaceX for 3 years',
        'Senior Engineer at automotive startup',
        'Lead Engineer at Tesla',
        'Promoted to Principal Engineer'
      ],
      advice: 'Engineering is about solving complex problems. Find your passion within engineering - whether it\'s aerospace, automotive, or renewable energy. Never stop innovating.',
      education: 'MS in Mechanical Engineering',
      yearsExperience: 9
    },
    {
      id: '6',
      name: 'Marcus Johnson',
      currentRole: 'Marketing Director',
      company: 'Nike',
      domain: 'Marketing',
      image: '📈',
      journey: 'Started in digital marketing at a small agency, specialized in social media campaigns, moved to larger agencies, and eventually landed at Nike where he leads global digital campaigns.',
      keyMilestones: [
        'Marketing degree from Northwestern',
        'Digital Marketing Specialist at local agency',
        'Social Media Manager at mid-size agency',
        'Senior Marketing Manager at global firm',
        'Marketing Director at Nike'
      ],
      advice: 'Marketing is evolving rapidly with technology. Stay adaptable, learn data analytics, and understand your audience deeply. Creativity combined with data wins.',
      education: 'BA in Marketing',
      yearsExperience: 8
    }
  ];

  const domains = ['all', ...new Set(successStories.map(story => story.domain))];

  const filteredStories = successStories.filter(story => 
    selectedDomain === 'all' || story.domain === selectedDomain
  );

  const toggleExpanded = (storyId: string) => {
    setExpandedStory(expandedStory === storyId ? null : storyId);
  };

  return (
    <div className="max-w-7xl mx-auto">
      <div className="mb-8">
        <div className="flex items-center space-x-3 mb-4">
          <Trophy className="w-8 h-8 text-yellow-600" />
          <h1 className="text-3xl font-bold text-slate-800">Success Stories</h1>
        </div>
        
        <p className="text-slate-600 mb-6">
          Get inspired by real professionals who have built successful careers. Perfect for{' '}
          {userType === 'student' && 'students to see what\'s possible in their future careers'}
          {userType === 'graduate' && 'recent graduates to understand career progression paths'}
          {userType === 'professional' && 'professionals looking to advance or change career directions'}
        </p>

        {/* Filter */}
        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-2">
            <Filter className="w-5 h-5 text-slate-500" />
            <span className="text-sm font-medium text-slate-700">Filter by domain:</span>
          </div>
          
          <select
            value={selectedDomain}
            onChange={(e) => setSelectedDomain(e.target.value)}
            className="px-4 py-2 rounded-lg border border-gray-200 focus:ring-4 focus:ring-blue-100 focus:border-blue-500 transition-all outline-none bg-white"
          >
            {domains.map(domain => (
              <option key={domain} value={domain}>
                {domain === 'all' ? 'All Domains' : domain}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Success Stories Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {filteredStories.map((story) => {
          const isExpanded = expandedStory === story.id;
          
          return (
            <div key={story.id} className="bg-[#d0f4de] rounded-xl shadow-sm border border-teal-600 overflow-hidden hover:shadow-lg transition-shadow">
              {/* Story Header */}
              <div className="p-6 border-b border-gray-100">
                <div className="flex items-start space-x-4">
                  <div className="w-16 h-16 bg-gradient-to-br from-blue-100 to-purple-100 rounded-full flex items-center justify-center text-2xl">
                    {story.image}
                  </div>
                  
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-slate-800 mb-1">{story.name}</h3>
                    <p className="text-blue-600 font-medium mb-1">{story.currentRole}</p>
                    <p className="text-slate-600 text-sm mb-2">{story.company}</p>
                    
                    <div className="flex items-center space-x-4 text-sm text-slate-500">
                      <span className="inline-block px-2 py-1 bg-blue-100 text-blue-700 rounded-full text-xs font-medium">
                        {story.domain}
                      </span>
                      <span>{story.yearsExperience} years experience</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Story Content */}
              <div className="p-6">
                <h4 className="font-semibold text-slate-800 mb-3">Career Journey</h4>
                <p className="text-slate-600 text-sm leading-relaxed mb-4">
                  {story.journey}
                </p>

               
                <div className="mb-4">
                  <h5 className="font-semibold text-slate-700 mb-2 text-sm">Key Milestones</h5>
                  <ul className="space-y-2">
                    {(isExpanded ? story.keyMilestones : story.keyMilestones.slice(0, 3)).map((milestone, index) => (
                      <li key={index} className="flex items-start space-x-2 text-sm">
                        <div className="w-6 h-6 bg-green-100 text-green-700 rounded-full flex items-center justify-center text-xs font-bold mt-0.5">
                          {index + 1}
                        </div>
                        <span className="text-slate-600 leading-relaxed">{milestone}</span>
                      </li>
                    ))}
                    {!isExpanded && story.keyMilestones.length > 3 && (
                      <li className="text-sm text-slate-500 italic">
                        +{story.keyMilestones.length - 3} more milestones...
                      </li>
                    )}
                  </ul>
                </div>

                {/* Expanded Content */}
                {isExpanded && (
                  <div className="space-y-4 border-t pt-4">
                    <div>
                      <h5 className="font-semibold text-slate-800 mb-2 text-sm">Career Advice</h5>
                      <p className="text-slate-700 text-sm leading-relaxed bg-yellow-50 p-3 rounded-lg border border-yellow-200">
                        "{story.advice}"
                      </p>
                    </div>
                    
                    <div>
                      <h5 className="font-semibold text-slate-700 mb-2 text-sm">Education Background</h5>
                      <p className="text-slate-600 text-sm">{story.education}</p>
                    </div>
                  </div>
                )}

                {/* Toggle Button */}
                <button
                  onClick={() => toggleExpanded(story.id)}
                  className="mt-4 flex items-center space-x-2 text-blue-600 hover:text-blue-700 text-sm font-medium transition-colors"
                >
                  <span>{isExpanded ? 'Show Less' : 'Read Full Story'}</span>
                  <ChevronRight className={`w-4 h-4 transform transition-transform ${isExpanded ? 'rotate-90' : ''}`} />
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {filteredStories.length === 0 && (
        <div className="text-center py-12">
          <div className="text-4xl mb-4">🏆</div>
          <h3 className="text-xl font-semibold text-slate-800 mb-2">No stories found</h3>
          <p className="text-slate-600">Try selecting a different domain to see more success stories.</p>
        </div>
      )}

      {/* Inspirational Quote */}
      <div className="mt-12 bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl p-8 text-white text-center">
        <h2 className="text-2xl font-bold mb-4">Your Success Story Starts Today</h2>
        <p className="text-lg opacity-90 mb-4">
          "Every expert was once a beginner. Every pro was once an amateur. Every icon was once an unknown."
        </p>
        <p className="text-sm opacity-75">
          Start building your career story with the resources and guidance available right here.
        </p>
      </div>
    </div>
  );
};

export default SuccessStories;