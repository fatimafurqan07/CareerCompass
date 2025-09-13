import React from 'react';
import { Heart, Target, Users, Award, Lightbulb, Globe } from 'lucide-react';

interface AboutUsProps {
  onPageChange: (page: string) => void; 
}

const AboutUs: React.FC<AboutUsProps> = ({ onPageChange }) => {
  return (
    <div className="max-w-7xl mx-auto">
      {/* Hero Section */}
      <div className="text-center mb-16">
        <h1 className="text-4xl font-bold text-slate-800 mb-6">About CareerCompass</h1>
        <p className="text-xl text-slate-600 max-w-4xl mx-auto leading-relaxed">
          We're on a mission to democratize career guidance and help individuals discover their true potential.
          CareerCompass was born from the belief that everyone deserves access to quality career advice,
          regardless of their background or circumstances.
        </p>
      </div>

      {/* Mission & Vision */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
        <div className="bg-blue-50 rounded-xl p-8 border border-blue-200">
          <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center mb-6">
            <Target className="w-8 h-8 text-white" />
          </div>
          <h2 className="text-2xl font-bold text-blue-800 mb-4">Our Mission</h2>
          <p className="text-blue-700 leading-relaxed">
            To provide comprehensive, personalized career guidance that empowers individuals to make informed
            decisions about their professional futures. We bridge the gap between education and employment by
            offering resources, tools, and expert advice tailored to each person's unique journey.
          </p>
        </div>

        <div className="bg-purple-50 rounded-xl p-8 border border-purple-200">
          <div className="w-16 h-16 bg-purple-600 rounded-full flex items-center justify-center mb-6">
            <Lightbulb className="w-8 h-8 text-white" />
          </div>
          <h2 className="text-2xl font-bold text-purple-800 mb-4">Our Vision</h2>
          <p className="text-purple-700 leading-relaxed">
            A world where career decisions are made with confidence, backed by comprehensive knowledge and
            personalized guidance. We envision a future where every individual can navigate their career
            path successfully, contributing to a more fulfilled and productive global workforce.
          </p>
        </div>
      </div>

      {/* Our Story */}
      <div className="bg-white rounded-xl shadow-sm p-8 border border-gray-100 mb-16">
        <h2 className="text-3xl font-bold text-slate-800 mb-6 text-center">Our Story</h2>
        <div className="prose prose-slate max-w-none">
          <p className="text-slate-600 leading-relaxed mb-6">
            CareerCompass was founded in 2024 by a team of passionate educators, career counselors, and technology
            professionals who witnessed firsthand the challenges faced by students and professionals in navigating
            their career paths. We noticed that quality career guidance was often expensive, inaccessible, or
            one-size-fits-all.
          </p>

          <p className="text-slate-600 leading-relaxed mb-6">
            Our founders came from diverse backgrounds - from corporate HR executives who saw talented individuals
            stuck in mismatched roles, to university counselors overwhelmed by the sheer number of students needing
            guidance, to career changers who struggled to find relevant, actionable advice.
          </p>

          <p className="text-slate-600 leading-relaxed">
            We decided to create a platform that combines the best of human expertise with technology's reach and
            personalization capabilities. CareerCompass brings together comprehensive career resources, expert insights,
            and personalized recommendations to help individuals at every stage of their professional journey.
          </p>
        </div>
      </div>

      {/* Core Values */}
      <div className="mb-16">
        <h2 className="text-3xl font-bold text-slate-800 mb-8 text-center">Our Core Values</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="text-center p-6">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Heart className="w-8 h-8 text-green-600" />
            </div>
            <h3 className="text-xl font-semibold text-slate-800 mb-3">Empathy</h3>
            <p className="text-slate-600">
              We understand that career decisions are deeply personal and often stressful. Every interaction
              is guided by genuine care for our users' success and well-being.
            </p>
          </div>

          <div className="text-center p-6">
            <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Globe className="w-8 h-8 text-blue-600" />
            </div>
            <h3 className="text-xl font-semibold text-slate-800 mb-3">Accessibility</h3>
            <p className="text-slate-600">
              Quality career guidance shouldn't be a privilege. We're committed to making our resources
              available and useful for people from all backgrounds and circumstances.
            </p>
          </div>

          <div className="text-center p-6">
            <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Award className="w-8 h-8 text-purple-600" />
            </div>
            <h3 className="text-xl font-semibold text-slate-800 mb-3">Excellence</h3>
            <p className="text-slate-600">
              We continuously strive for the highest quality in our content, tools, and user experience.
              Your success is our measure of excellence.
            </p>
          </div>
        </div>
      </div>

      {/* Team Section */}
<div className="mb-16">
  <h2 className="text-3xl font-bold text-slate-800 mb-8 text-center">Meet Our Team</h2>
  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 justify-items-center">
    {[
      {
        name: 'Iqra Azizullah',
        role: 'Co-Founder & CEO',
        image: 'https://i.pinimg.com/736x/fd/71/ea/fd71eaf71a5e04b4a74b5ba3a7784a93.jpg',
        bio: 'Visionary leader with expertise in organizational psychology, career development, and building innovative strategies for company growth.'
      },
      {
        name: 'Kainat Azizullah',
        role: 'Founder & CO-CEO',
        image: 'https://i.pinimg.com/1200x/00/09/eb/0009ebd0a5ecfba3315a26a36d2cb8e9.jpg',
        bio: 'Entrepreneur and strategic thinker with a strong background in educational technology and leadership, driving the company’s mission forward.'
      },
      {
        name: 'Fatima Furqan',
        role: 'Product Manager',
        image: 'https://i.pinimg.com/736x/46/8d/c2/468dc2c31a96a491a7cedd6e0697cd69.jpg',
        bio: 'Experienced product strategist skilled in product design, development, and cross-functional team leadership to deliver impactful solutions.'
      },
      {
        name: 'Afshan Furqan',
        role: 'Head of Content',
        image: 'https://i.pinimg.com/736x/cb/5f/7a/cb5f7a63c898f3a82eeac5aae01a77c0.jpg',
        bio: 'Content specialist passionate about creating engaging, educational, and globally relevant resources to support user growth and learning.'
      },
      {
        name: 'Hanzala Qureshi',
        role: 'Lead UX Designer',
        image: 'https://i.pinimg.com/736x/3e/08/37/3e08374e03a362281cc6fab3a51029a8.jpg',
        bio: 'Creative design leader focused on building intuitive, accessible, and inclusive user experiences across digital platforms.'
      },
      {
        name: 'Wajahat Ali',
        role: 'Marketing Director',
        image: 'https://i.pinimg.com/736x/6a/01/6a/6a016a693b53175681e0b9d222e65451.jpg',
        bio: 'Marketing strategist with over a decade of experience in brand building, digital campaigns, and driving customer engagement.'
      }
    ].map((member, index) => (
      <div 
        key={index} 
        className="relative bg-white rounded-2xl shadow-md p-8 border border-gray-100 text-center w-80 overflow-hidden"
      >
        
        <div className="absolute inset-0 bg-gradient-to-br from-blue-500 to-purple-600 opacity-30"></div>

        
        <div className="relative">
          <div className="w-32 h-32 mx-auto mb-6">
            <img src={member.image} alt={member.name} className="w-full h-full object-cover rounded-full" />
          </div>
          <h3 className="text-xl font-semibold text-slate-800 mb-2">{member.name}</h3>
          <p className="text-blue-600 font-medium mb-3">{member.role}</p>
          <p className="text-slate-600 text-sm">{member.bio}</p>
        </div>
      </div>
    ))}
  </div>
</div>

      {/* Impact Statistics */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl p-8 text-white mb-16">
        <h2 className="text-3xl font-bold mb-8 text-center">Our Impact</h2>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 text-center">
          <div>
            <div className="text-4xl font-bold mb-2">50,000+</div>
            <div className="text-blue-100">Users Guided</div>
          </div>
          <div>
            <div className="text-4xl font-bold mb-2">1,200+</div>
            <div className="text-blue-100">Career Paths Explored</div>
          </div>
          <div>
            <div className="text-4xl font-bold mb-2">85%</div>
            <div className="text-blue-100">Success Rate</div>
          </div>
          <div>
            <div className="text-4xl font-bold mb-2">24/7</div>
            <div className="text-blue-100">Platform Availability</div>
          </div>
        </div>
      </div>

      {/* Partners and Recognition */}
      <div className="text-center mb-16">
        <h2 className="text-3xl font-bold text-slate-800 mb-8">Recognition & Partnerships</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
            <div className="text-4xl mb-4">🏆</div>
            <h3 className="font-semibold text-slate-800 mb-2">EdTech Innovation Award 2024</h3>
            <p className="text-slate-600 text-sm">Recognized for innovative approach to career guidance</p>
          </div>

          <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
            <div className="text-4xl mb-4">🤝</div>
            <h3 className="font-semibold text-slate-800 mb-2">University Partnerships</h3>
            <p className="text-slate-600 text-sm">Collaborating with 50+ educational institutions globally</p>
          </div>

          <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
            <div className="text-4xl mb-4">⭐</div>
            <h3 className="font-semibold text-slate-800 mb-2">4.9/5 User Rating</h3>
            <p className="text-slate-600 text-sm">Based on 10,000+ user reviews and feedback</p>
          </div>
        </div>
      </div>

      {/* Join Our Mission */}
      <div className="bg-slate-50 rounded-xl p-8 text-center">
        <h2 className="text-2xl font-bold text-slate-800 mb-4">Join Our Mission</h2>
        <p className="text-slate-600 mb-6 max-w-3xl mx-auto">
          Whether you're a career professional, educator, or industry expert, we're always looking for
          passionate individuals to join our mission of democratizing career guidance. Together, we can
          help millions of people find their perfect career path.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button
            onClick={() => onPageChange('career-bank')} 
            className="px-6 py-3 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition-colors"
          >
            Explore Careers
          </button>
        </div>
      </div>
    </div>
  );
};

export default AboutUs;
