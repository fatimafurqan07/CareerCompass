import React, { useState } from 'react';
import { GraduationCap, BookOpen, Globe, Users, FileText } from 'lucide-react';
import type { UserType } from '../App';

interface AdmissionCoachingProps {
  userType: UserType;
}

const AdmissionCoaching: React.FC<AdmissionCoachingProps> = ({ userType }) => {
  const [activeSection, setActiveSection] = useState('stream-selection');

  const sections = [
    {
      id: 'stream-selection',
      title: 'Stream Selection (Post-10th)',
      icon: BookOpen,
      available: true
    },
    {
      id: 'study-abroad',
      title: 'Study Abroad Guidelines',
      icon: Globe,
      available: true
    },
    {
      id: 'interview-tips',
      title: 'Interview Tips',
      icon: Users,
      available: userType === 'graduate' || userType === 'professional'
    },
    {
      id: 'resume-guidelines',
      title: 'Resume Guidelines',
      icon: FileText,
      available: userType === 'graduate' || userType === 'professional'
    }
  ];

  const availableSections = sections.filter(section => section.available);

  const renderContent = () => {
    switch (activeSection) {
      case 'stream-selection':
        return (
          <div className="space-y-8">
            <div>
              <h2 className="text-2xl font-bold text-slate-800 mb-4">Stream Selection After 10th Grade</h2>
              <p className="text-slate-600 mb-6">
                Choosing the right academic stream after completing 10th grade is crucial for your future career. 
                This decision will shape your educational path and open doors to specific career opportunities.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {/* Science Stream */}
              <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl p-6 border border-blue-200">
                <div className="w-12 h-12 bg-blue-600 rounded-lg flex items-center justify-center mb-4">
                  <span className="text-white font-bold text-xl">⚗️</span>
                </div>
                <h3 className="text-xl font-semibold text-blue-800 mb-3">Science Stream</h3>
                <div className="space-y-4 text-sm text-blue-700">
                  <div>
                    <strong>Subjects:</strong>
                    <ul className="mt-1 space-y-1">
                      <li>• Physics, Chemistry, Mathematics (PCM)</li>
                      <li>• Physics, Chemistry, Biology (PCB)</li>
                      <li>• Computer Science (optional)</li>
                    </ul>
                  </div>
                  <div>
                    <strong>Career Options:</strong>
                    <ul className="mt-1 space-y-1">
                      <li>• Engineering & Technology</li>
                      <li>• Medical & Healthcare</li>
                      <li>• Research & Development</li>
                      <li>• Data Science & Analytics</li>
                    </ul>
                  </div>
                  <div>
                    <strong>Best For:</strong> Students with strong analytical thinking and interest in STEM fields
                  </div>
                </div>
              </div>

              {/* Commerce Stream */}
              <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-xl p-6 border border-green-200">
                <div className="w-12 h-12 bg-green-600 rounded-lg flex items-center justify-center mb-4">
                  <span className="text-white font-bold text-xl">📊</span>
                </div>
                <h3 className="text-xl font-semibold text-green-800 mb-3">Commerce Stream</h3>
                <div className="space-y-4 text-sm text-green-700">
                  <div>
                    <strong>Subjects:</strong>
                    <ul className="mt-1 space-y-1">
                      <li>• Accountancy</li>
                      <li>• Business Studies</li>
                      <li>• Economics</li>
                      <li>• Mathematics (optional)</li>
                    </ul>
                  </div>
                  <div>
                    <strong>Career Options:</strong>
                    <ul className="mt-1 space-y-1">
                      <li>• Banking & Finance</li>
                      <li>• Business & Management</li>
                      <li>• Chartered Accountancy</li>
                      <li>• Marketing & Sales</li>
                    </ul>
                  </div>
                  <div>
                    <strong>Best For:</strong> Students interested in business, finance, and entrepreneurship
                  </div>
                </div>
              </div>

              {/* Arts/Humanities Stream */}
              <div className="bg-gradient-to-br from-purple-50 to-purple-100 rounded-xl p-6 border border-purple-200">
                <div className="w-12 h-12 bg-purple-600 rounded-lg flex items-center justify-center mb-4">
                  <span className="text-white font-bold text-xl">🎨</span>
                </div>
                <h3 className="text-xl font-semibold text-purple-800 mb-3">Arts/Humanities</h3>
                <div className="space-y-4 text-sm text-purple-700">
                  <div>
                    <strong>Subjects:</strong>
                    <ul className="mt-1 space-y-1">
                      <li>• History, Geography</li>
                      <li>• Political Science</li>
                      <li>• Psychology, Sociology</li>
                      <li>• Literature & Languages</li>
                    </ul>
                  </div>
                  <div>
                    <strong>Career Options:</strong>
                    <ul className="mt-1 space-y-1">
                      <li>• Civil Services</li>
                      <li>• Media & Journalism</li>
                      <li>• Teaching & Education</li>
                      <li>• Creative Arts & Design</li>
                    </ul>
                  </div>
                  <div>
                    <strong>Best For:</strong> Students with strong communication skills and interest in social sciences
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-yellow-50 rounded-xl p-6 border border-yellow-200">
              <h3 className="font-semibold text-yellow-800 mb-3">💡 Decision-Making Tips</h3>
              <ul className="text-yellow-700 space-y-2 text-sm">
                <li>• <strong>Assess your interests:</strong> What subjects do you enjoy most?</li>
                <li>• <strong>Evaluate your strengths:</strong> Are you better with numbers, creativity, or analysis?</li>
                <li>• <strong>Research career prospects:</strong> Look into future job opportunities in each stream</li>
                <li>• <strong>Consider aptitude tests:</strong> Take career assessment tests to understand your inclinations</li>
                <li>• <strong>Seek guidance:</strong> Talk to teachers, parents, and career counselors</li>
                <li>• <strong>Think long-term:</strong> Consider where you see yourself in 10-15 years</li>
              </ul>
            </div>
          </div>
        );

      case 'study-abroad':
        return (
          <div className="space-y-8">
            <div>
              <h2 className="text-2xl font-bold text-slate-800 mb-4">Study Abroad Guidelines</h2>
              <p className="text-slate-600 mb-6">
                Studying abroad can be a transformative experience, offering world-class education, cultural exposure, 
                and global career opportunities. Here's your comprehensive guide to making it happen.
              </p>
            </div>

            {/* Planning Timeline */}
            <div className="bg-white rounded-xl p-6 border border-gray-100 shadow-sm">
              <h3 className="text-xl font-semibold text-slate-800 mb-4">📅 Planning Timeline</h3>
              <div className="space-y-4">
                <div className="flex items-start space-x-4">
                  <div className="w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center text-sm font-bold">
                    1
                  </div>
                  <div>
                    <strong className="text-slate-800">12-18 months before:</strong>
                    <p className="text-slate-600 text-sm mt-1">Research countries, universities, and programs. Start building your academic profile.</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center text-sm font-bold">
                    2
                  </div>
                  <div>
                    <strong className="text-slate-800">8-12 months before:</strong>
                    <p className="text-slate-600 text-sm mt-1">Take standardized tests (TOEFL/IELTS, GRE/GMAT). Prepare application documents.</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center text-sm font-bold">
                    3
                  </div>
                  <div>
                    <strong className="text-slate-800">6-8 months before:</strong>
                    <p className="text-slate-600 text-sm mt-1">Submit applications and scholarship forms. Request letters of recommendation.</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center text-sm font-bold">
                    4
                  </div>
                  <div>
                    <strong className="text-slate-800">3-6 months before:</strong>
                    <p className="text-slate-600 text-sm mt-1">Receive admission decisions. Apply for student visa and arrange finances.</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Popular Destinations */}
              <div className="bg-white rounded-xl p-6 border border-gray-100 shadow-sm">
                <h3 className="text-lg font-semibold text-slate-800 mb-4">🌍 Popular Destinations</h3>
                <div className="space-y-3">
                  <div className="p-3 bg-blue-50 rounded-lg">
                    <strong className="text-blue-800">United States</strong>
                    <p className="text-blue-700 text-sm">World-class universities, diverse programs, post-study work opportunities</p>
                  </div>
                  <div className="p-3 bg-green-50 rounded-lg">
                    <strong className="text-green-800">Canada</strong>
                    <p className="text-green-700 text-sm">Affordable education, immigration-friendly policies, high quality of life</p>
                  </div>
                  <div className="p-3 bg-purple-50 rounded-lg">
                    <strong className="text-purple-800">United Kingdom</strong>
                    <p className="text-purple-700 text-sm">Shorter degree programs, prestigious institutions, cultural heritage</p>
                  </div>
                  <div className="p-3 bg-orange-50 rounded-lg">
                    <strong className="text-orange-800">Australia</strong>
                    <p className="text-orange-700 text-sm">Research opportunities, work-study balance, beautiful environment</p>
                  </div>
                </div>
              </div>

              {/* Financial Planning */}
              <div className="bg-white rounded-xl p-6 border border-gray-100 shadow-sm">
                <h3 className="text-lg font-semibold text-slate-800 mb-4">💰 Financial Planning</h3>
                <div className="space-y-4">
                  <div>
                    <strong className="text-slate-700">Tuition Fees (Annual):</strong>
                    <ul className="text-sm text-slate-600 mt-1 space-y-1">
                      <li>• USA: $20,000 - $70,000</li>
                      <li>• UK: £10,000 - £40,000</li>
                      <li>• Canada: CAD $15,000 - $35,000</li>
                      <li>• Australia: AUD $20,000 - $45,000</li>
                    </ul>
                  </div>
                  <div>
                    <strong className="text-slate-700">Living Expenses:</strong>
                    <ul className="text-sm text-slate-600 mt-1 space-y-1">
                      <li>• Accommodation: $8,000 - $15,000/year</li>
                      <li>• Food & Personal: $3,000 - $8,000/year</li>
                      <li>• Books & Supplies: $1,000 - $2,000/year</li>
                      <li>• Transportation: $500 - $2,000/year</li>
                    </ul>
                  </div>
                  <div>
                    <strong className="text-slate-700">Funding Options:</strong>
                    <ul className="text-sm text-slate-600 mt-1 space-y-1">
                      <li>• Merit-based scholarships</li>
                      <li>• Need-based financial aid</li>
                      <li>• Graduate assistantships</li>
                      <li>• Education loans</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-green-50 rounded-xl p-6 border border-green-200">
              <h3 className="font-semibold text-green-800 mb-3">✅ Application Checklist</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-green-700">
                <ul className="space-y-2">
                  <li>• Academic transcripts</li>
                  <li>• Standardized test scores</li>
                  <li>• Letters of recommendation</li>
                  <li>• Statement of purpose</li>
                  <li>• Resume/CV</li>
                </ul>
                <ul className="space-y-2">
                  <li>• Portfolio (if applicable)</li>
                  <li>• Financial documentation</li>
                  <li>• Passport and visa documents</li>
                  <li>• Health insurance</li>
                  <li>• Accommodation arrangements</li>
                </ul>
              </div>
            </div>
          </div>
        );

      case 'interview-tips':
        return (
          <div className="space-y-8">
            <div>
              <h2 className="text-2xl font-bold text-slate-800 mb-4">Professional Interview Tips</h2>
              <p className="text-slate-600 mb-6">
                Master the art of interviewing with these proven strategies. Whether you're a recent graduate 
                or an experienced professional, these tips will help you make a lasting impression.
              </p>
            </div>

            {/* Interview Phases */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-blue-50 rounded-xl p-6 border border-blue-200">
                <h3 className="text-lg font-semibold text-blue-800 mb-4">📋 Before the Interview</h3>
                <ul className="space-y-2 text-sm text-blue-700">
                  <li>• Research the company thoroughly</li>
                  <li>• Study the job description</li>
                  <li>• Prepare your STAR stories</li>
                  <li>• Practice common questions</li>
                  <li>• Choose appropriate attire</li>
                  <li>• Plan your route and timing</li>
                  <li>• Prepare thoughtful questions</li>
                </ul>
              </div>

              <div className="bg-green-50 rounded-xl p-6 border border-green-200">
                <h3 className="text-lg font-semibold text-green-800 mb-4">💬 During the Interview</h3>
                <ul className="space-y-2 text-sm text-green-700">
                  <li>• Arrive 10-15 minutes early</li>
                  <li>• Maintain good eye contact</li>
                  <li>• Use confident body language</li>
                  <li>• Listen actively to questions</li>
                  <li>• Provide specific examples</li>
                  <li>• Show enthusiasm and interest</li>
                  <li>• Ask insightful questions</li>
                </ul>
              </div>

              <div className="bg-purple-50 rounded-xl p-6 border border-purple-200">
                <h3 className="text-lg font-semibold text-purple-800 mb-4">📧 After the Interview</h3>
                <ul className="space-y-2 text-sm text-purple-700">
                  <li>• Send thank-you email within 24 hours</li>
                  <li>• Reiterate your interest</li>
                  <li>• Address any concerns raised</li>
                  <li>• Follow up appropriately</li>
                  <li>• Reflect on your performance</li>
                  <li>• Continue your job search</li>
                  <li>• Prepare for next rounds</li>
                </ul>
              </div>
            </div>

            {/* Common Questions */}
            <div className="bg-white rounded-xl p-6 border border-gray-100 shadow-sm">
              <h3 className="text-xl font-semibold text-slate-800 mb-4">❓ Common Interview Questions & How to Answer</h3>
              <div className="space-y-4">
                <div className="p-4 bg-slate-50 rounded-lg">
                  <strong className="text-slate-800">"Tell me about yourself"</strong>
                  <p className="text-slate-600 text-sm mt-2">
                    <strong>Tip:</strong> Use the Present-Past-Future formula. Start with your current role, 
                    mention relevant past experience, and explain your career goals.
                  </p>
                </div>
                <div className="p-4 bg-slate-50 rounded-lg">
                  <strong className="text-slate-800">"Why do you want to work here?"</strong>
                  <p className="text-slate-600 text-sm mt-2">
                    <strong>Tip:</strong> Show you've researched the company. Connect your values and goals 
                    with the company's mission and culture.
                  </p>
                </div>
                <div className="p-4 bg-slate-50 rounded-lg">
                  <strong className="text-slate-800">"What's your greatest weakness?"</strong>
                  <p className="text-slate-600 text-sm mt-2">
                    <strong>Tip:</strong> Choose a real weakness but show how you're working to improve it. 
                    Focus on growth and learning.
                  </p>
                </div>
                <div className="p-4 bg-slate-50 rounded-lg">
                  <strong className="text-slate-800">"Where do you see yourself in 5 years?"</strong>
                  <p className="text-slate-600 text-sm mt-2">
                    <strong>Tip:</strong> Show ambition while staying realistic. Align your goals with 
                    potential growth opportunities at the company.
                  </p>
                </div>
              </div>
            </div>

            {/* STAR Method */}
            <div className="bg-yellow-50 rounded-xl p-6 border border-yellow-200">
              <h3 className="font-semibold text-yellow-800 mb-3">⭐ Master the STAR Method</h3>
              <p className="text-yellow-700 mb-4 text-sm">
                Use this framework to structure your answers to behavioral questions:
              </p>
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4 text-sm">
                <div>
                  <strong className="text-yellow-800">Situation</strong>
                  <p className="text-yellow-700 mt-1">Set the context and background</p>
                </div>
                <div>
                  <strong className="text-yellow-800">Task</strong>
                  <p className="text-yellow-700 mt-1">Describe what you needed to accomplish</p>
                </div>
                <div>
                  <strong className="text-yellow-800">Action</strong>
                  <p className="text-yellow-700 mt-1">Explain what actions you took</p>
                </div>
                <div>
                  <strong className="text-yellow-800">Result</strong>
                  <p className="text-yellow-700 mt-1">Share the outcomes and what you learned</p>
                </div>
              </div>
            </div>
          </div>
        );

      case 'resume-guidelines':
        return (
          <div className="space-y-8">
            <div>
              <h2 className="text-2xl font-bold text-slate-800 mb-4">Resume Guidelines</h2>
              <p className="text-slate-600 mb-6">
                Create a compelling resume that showcases your skills, experience, and potential. 
                Follow these guidelines to make your resume stand out to recruiters and hiring managers.
              </p>
            </div>

            {/* Resume Structure */}
            <div className="bg-white rounded-xl p-6 border border-gray-100 shadow-sm">
              <h3 className="text-xl font-semibold text-slate-800 mb-4">📄 Resume Structure</h3>
              <div className="space-y-4">
                {[
                  { section: 'Contact Information', content: 'Full name, phone, email, LinkedIn, location (city, state)' },
                  { section: 'Professional Summary', content: '2-3 lines highlighting your key qualifications and career focus' },
                  { section: 'Work Experience', content: 'List in reverse chronological order with quantified achievements' },
                  { section: 'Education', content: 'Degree, institution, graduation date, relevant coursework (if recent grad)' },
                  { section: 'Skills', content: 'Technical skills, software proficiency, languages' },
                  { section: 'Additional Sections', content: 'Certifications, projects, publications, volunteer work (optional)' }
                ].map((item, index) => (
                  <div key={index} className="flex items-start space-x-4 p-4 bg-slate-50 rounded-lg">
                    <div className="w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center text-sm font-bold">
                      {index + 1}
                    </div>
                    <div>
                      <strong className="text-slate-800">{item.section}</strong>
                      <p className="text-slate-600 text-sm mt-1">{item.content}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Do's */}
              <div className="bg-green-50 rounded-xl p-6 border border-green-200">
                <h3 className="text-lg font-semibold text-green-800 mb-4">✅ Do's</h3>
                <ul className="space-y-2 text-sm text-green-700">
                  <li>• Keep it to 1-2 pages maximum</li>
                  <li>• Use action verbs (achieved, led, improved)</li>
                  <li>• Quantify your achievements with numbers</li>
                  <li>• Tailor your resume for each job application</li>
                  <li>• Use consistent formatting and fonts</li>
                  <li>• Include relevant keywords from job descriptions</li>
                  <li>• Use professional email address</li>
                  <li>• Save as PDF to preserve formatting</li>
                  <li>• Proofread multiple times for errors</li>
                  <li>• Use white space effectively</li>
                </ul>
              </div>

              {/* Don'ts */}
              <div className="bg-red-50 rounded-xl p-6 border border-red-200">
                <h3 className="text-lg font-semibold text-red-800 mb-4">❌ Don'ts</h3>
                <ul className="space-y-2 text-sm text-red-700">
                  <li>• Don't include personal information (age, photo)</li>
                  <li>• Don't use unprofessional email addresses</li>
                  <li>• Don't lie or exaggerate achievements</li>
                  <li>• Don't use generic objective statements</li>
                  <li>• Don't include irrelevant work experience</li>
                  <li>• Don't use fancy fonts or colors</li>
                  <li>• Don't forget to update contact information</li>
                  <li>• Don't submit without customizing for the role</li>
                  <li>• Don't include references (say "available upon request")</li>
                  <li>• Don't use passive voice</li>
                </ul>
              </div>
            </div>

            {/* Action Verbs */}
            <div className="bg-blue-50 rounded-xl p-6 border border-blue-200">
              <h3 className="font-semibold text-blue-800 mb-4">🚀 Powerful Action Verbs by Category</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-sm text-blue-700">
                <div>
                  <strong>Leadership:</strong>
                  <p>Directed, supervised, coordinated, managed, guided, mentored, delegated, facilitated</p>
                </div>
                <div>
                  <strong>Achievement:</strong>
                  <p>Achieved, exceeded, improved, increased, enhanced, optimized, streamlined, delivered</p>
                </div>
                <div>
                  <strong>Communication:</strong>
                  <p>Presented, negotiated, collaborated, influenced, persuaded, consulted, communicated, authored</p>
                </div>
                <div>
                  <strong>Problem-Solving:</strong>
                  <p>Analyzed, resolved, diagnosed, troubleshot, innovated, redesigned, restructured, implemented</p>
                </div>
                <div>
                  <strong>Technical:</strong>
                  <p>Developed, programmed, designed, configured, integrated, automated, tested, deployed</p>
                </div>
                <div>
                  <strong>Research:</strong>
                  <p>Researched, investigated, evaluated, assessed, measured, surveyed, compiled, documented</p>
                </div>
              </div>
            </div>

            {/* Sample Achievement Statements */}
            <div className="bg-white rounded-xl p-6 border border-gray-100 shadow-sm">
              <h3 className="text-lg font-semibold text-slate-800 mb-4">📈 Sample Achievement Statements</h3>
              <div className="space-y-3">
                <div className="p-3 bg-slate-50 rounded-lg">
                  <strong className="text-slate-800">Weak:</strong> "Responsible for managing social media accounts"
                  <br />
                  <strong className="text-green-700">Strong:</strong> "Increased social media engagement by 150% and follower count by 2,000+ through strategic content planning and community management"
                </div>
                <div className="p-3 bg-slate-50 rounded-lg">
                  <strong className="text-slate-800">Weak:</strong> "Helped customers with their problems"
                  <br />
                  <strong className="text-green-700">Strong:</strong> "Resolved 95% of customer inquiries on first contact, achieving 4.8/5 customer satisfaction rating and reducing response time by 30%"
                </div>
                <div className="p-3 bg-slate-50 rounded-lg">
                  <strong className="text-slate-800">Weak:</strong> "Worked on various projects"
                  <br />
                  <strong className="text-green-700">Strong:</strong> "Led cross-functional team of 8 members to deliver $2M software project 2 weeks ahead of schedule and 10% under budget"
                </div>
              </div>
            </div>
          </div>
        );

      default:
        return <div>Content not found</div>;
    }
  };

  return (
    <div className="max-w-7xl mx-auto">
      <div className="mb-8">
        <div className="flex items-center space-x-3 mb-4">
          <GraduationCap className="w-8 h-8 text-blue-600" />
          <h1 className="text-3xl font-bold text-slate-800">Admission & Coaching</h1>
        </div>
        
        <p className="text-slate-600 mb-6">
          Comprehensive guidance for academic and professional success. Access specialized resources for{' '}
          {userType === 'graduate' && 'recent graduates transitioning to professional careers'}
          {userType === 'professional' && 'experienced professionals seeking career advancement'}
          {userType === 'student' && 'students planning their educational journey'}
        </p>
      </div>

      {/* Navigation Tabs */}
      <div className="flex flex-wrap gap-2 mb-8 border-b border-gray-200">
        {availableSections.map((section) => {
          const Icon = section.icon;
          return (
            <button
              key={section.id}
              onClick={() => setActiveSection(section.id)}
              className={`flex items-center space-x-2 px-4 py-3 border-b-2 font-medium text-sm transition-colors ${
                activeSection === section.id
                  ? 'border-blue-600 text-blue-600'
                  : 'border-transparent text-slate-600 hover:text-blue-600 hover:border-blue-300'
              }`}
            >
              <Icon className="w-4 h-4" />
              <span>{section.title}</span>
            </button>
          );
        })}
      </div>

      {/* Content */}
      <div>{renderContent()}</div>
    </div>
  );
};

export default AdmissionCoaching;