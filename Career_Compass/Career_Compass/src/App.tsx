import React, { useState, useEffect } from 'react';
import {
  Clock, MapPin, Eye, User, GraduationCap,
  Menu, X, Building, Brain, Play, Trophy, Heart,
  Library, MessageCircle, GraduationCap as Cap, Bookmark
} from 'lucide-react';
import LandingPage from './components/LandingPage';
import CareerBank from './components/CareerBank';
import InterestQuiz from './components/InterestQuiz';
import MultimediaGuidance from './components/MultimediaGuidance';
import SuccessStories from './components/SuccessStories';
import ResourceLibrary from './components/ResourceLibrary';
import Feedback from './components/Feedback';
import AdmissionCoaching from './components/AdmissionCoaching';
import ContactUs from './components/ContactUs';
import AboutUs from './components/AboutUs';
import BookmarkSystem from './components/BookmarkSystem';
import SignIn from './components/SignIn';
import { Phone, Mail, Facebook, Twitter, Instagram, Linkedin } from "lucide-react";

export type UserType = 'student' | 'graduate' | 'professional' | null;

export interface BookmarkItem {
  id: string;
  type: 'career' | 'resource' | 'multimedia';
  title: string;
  description: string;
  notes?: string;
  removed?: boolean;
}

function App() {
  const [currentPage, setCurrentPage] = useState('home');
  const [userType, setUserType] = useState<UserType>(null);
  const [username, setUsername] = useState('');
  const [visitorCount, setVisitorCount] = useState(0);
  const [currentTime, setCurrentTime] = useState(new Date());
  const [location, setLocation] = useState('');
  const [bookmarks, setBookmarks] = useState<BookmarkItem[]>([]);
  const [recentlyViewed, setRecentlyViewed] = useState<string[]>([]);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [userName, setUserName] = useState('');


  const [signInOpen, setSignInOpen] = useState(false);

  useEffect(() => {
    const count = Math.floor(Math.random() * 10000) + 1000;
    setVisitorCount(count);

    const timer = setInterval(() => setCurrentTime(new Date()), 1000);

    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => setLocation(`${position.coords.latitude.toFixed(2)}, ${position.coords.longitude.toFixed(2)}`),
        () => setLocation('Location unavailable')
      );
    }

    return () => clearInterval(timer);
  }, []);

  const addBookmark = (item: BookmarkItem) => {
    setBookmarks(prev => [...prev.filter(b => b.id !== item.id), item]);
  };

  const removeBookmark = (id: string) => {
    setBookmarks(prev => prev.filter(b => b.id !== id));
  };

  const addToRecentlyViewed = (page: string) => {
    setRecentlyViewed(prev => {
      const updated = [page, ...prev.filter(p => p !== page)].slice(0, 5);
      return updated;
    });
  };

  const handlePageChange = (page: string) => {
    setCurrentPage(page);
    addToRecentlyViewed(page);
    setSidebarOpen(false);
  };

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <LandingPage onUserTypeSelect={setUserType} onUsernameChange={setUsername} onPageChange={handlePageChange} />;
      case 'career-bank':
        return <CareerBank userType={userType} userName={userName} onBookmark={addBookmark} />;
      case 'interest-quiz':
        return <InterestQuiz userType={userType} />;
      case 'multimedia':
        return <MultimediaGuidance userType={userType} userName={userName} onBookmark={addBookmark} />;
      case 'success-stories':
        return <SuccessStories userType={userType} />;
      case 'resources':
        return <ResourceLibrary userType={userType} userName={userName} onBookmark={addBookmark} />;
      case 'feedback':
        return <Feedback />;
      case 'admission-coaching':
        return <AdmissionCoaching userType={userType} />;
      case 'contact':
        return <ContactUs />;
      case 'about':
        return <AboutUs onPageChange={handlePageChange} />;
      case 'bookmarks':
        return <BookmarkSystem bookmarks={bookmarks} onRemoveBookmark={removeBookmark} />;
      default:
        return <LandingPage onUserTypeSelect={setUserType} onUsernameChange={setUsername} onPageChange={handlePageChange} />;
    }
  };

  const getBreadcrumb = () => {
    const breadcrumbs = [{ label: 'Home', page: 'home' }];
    if (currentPage !== 'home') {
      const pageLabels: { [key: string]: string } = {
        'career-bank': 'Career Bank',
        'interest-quiz': 'Interest Quiz',
        'multimedia': 'Multimedia Guidance',
        'success-stories': 'Success Stories',
        'resources': 'Resource Library',
        'feedback': 'Feedback',
        'admission-coaching': 'Admission & Coaching',
        'contact': 'Contact Us',
        'about': 'About Us',
        'bookmarks': 'Bookmarks'
      };
      breadcrumbs.push({ label: pageLabels[currentPage] || 'Page', page: currentPage });
    }
    return breadcrumbs;
  };

  return (
    <div className="min-h-screen" style={{
      background: 'linear-gradient(  #dec9e9, #f7fdffff, #e5d5eeff, #dec9e9)'
    }}>
      {/* Header */}
      <header className="bg-purple-900/95 backdrop-blur-sm border-b border-purple-900 sticky top-0 z-50 shadow-md">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <button onClick={() => setSidebarOpen(true)} className="p-2 rounded-md hover:bg-white/20 transition">
              <Menu className="w-6 h-6 text-white" />
            </button>
            <button onClick={() => handlePageChange('home')} className="flex items-center space-x-3 group">
              <div className="w-10 h-10 bg-gradient-to-r from-cyan-700 via-cyan-600 to-cyan-800 rounded-lg flex items-center justify-center group-hover:scale-105 transition">
                <GraduationCap className="w-6 h-6 text-white" />
              </div>
              <div className="text-left">
                <h1 className="text-xl font-bold text-white group-hover:text-sky-300 transition-colors">CareerCompass</h1>
                <p className="text-xs text-white">Your Path to Success</p>
              </div>
            </button>
          </div>
          <div className="hidden md:flex items-center space-x-6 text-sm text-white">
            {username && (
              <div className="flex items-center space-x-2">
                <User className="w-4 h-4" />
                <span>Welcome, {username}!</span>
              </div>
            )}
            <div className="flex items-center space-x-2">
              <Clock className="w-4 h-4" />
              <span>{currentTime.toLocaleTimeString()}</span>
            </div>
            <div className="flex items-center space-x-2">
              <MapPin className="w-4 h-4" />
              <span>{location || 'Getting location...'}</span>
            </div>
            <div className="flex items-center space-x-2">
              <Eye className="w-4 h-4" />
              <span>{visitorCount.toLocaleString()} visitors</span>
            </div>
          </div>
        </div>
      </header>

      {/* Sidebar */}
      {sidebarOpen && (
        <div className="fixed inset-0 z-[9999] flex">
          <div className="fixed inset-0 bg-black/50" onClick={() => setSidebarOpen(false)} />
          <div className="relative w-72 bg-white shadow-xl h-full flex flex-col animate-slideIn">
            <div className="flex items-center justify-between px-4 py-3 border-b border-purple-600">
              <h2 className="text-lg font-semibold text-black">Menu</h2>
              <button onClick={() => setSidebarOpen(false)} className="p-1 rounded hover:bg-purple-100/20">
                <X className="w-5 h-5 text-purple-700" />
              </button>
            </div>
            <nav className="p-4 space-y-2 flex-1 overflow-y-auto">
              {[
                { page: 'home', label: 'Home', icon: User },
                { page: 'career-bank', label: 'Career Bank', icon: Building },
                { page: 'interest-quiz', label: 'Interest Quiz', icon: Brain },
                { page: 'multimedia', label: 'Multimedia Guidance', icon: Play },
                { page: 'success-stories', label: 'Success Stories', icon: Trophy },
                { page: 'resources', label: 'Resource Library', icon: Library },
                { page: 'admission-coaching', label: 'Admission & Coaching', icon: Cap, condition: userType === 'graduate' || userType === 'professional' },
                { page: 'feedback', label: 'Feedback', icon: MessageCircle },
                { page: 'bookmarks', label: 'Bookmarks', icon: Bookmark },
                { page: 'about', label: 'About', icon: User },
                { page: 'contact', label: 'Contact Us', icon: MessageCircle },
                { page: 'sign-in', label: 'Sign In', icon: User }
              ].map((item) => {
                if (item.condition === false) return null;
                const Icon = item.icon;
                return (
                  <button key={item.page} onClick={() => {
                    if (item.page === 'sign-in') setSignInOpen(true);
                    else handlePageChange(item.page);
                  }} className="flex items-center space-x-2 w-full text-left px-3 py-2 rounded hover:bg-purple-100/20 transition">
                    <Icon className="w-4 h-4 text-black" />
                    <span className="text-black">{item.label}</span>
                  </button>
                );
              })}
            </nav>
          </div>
        </div>
      )}

      {/* Breadcrumb */}
      {currentPage !== 'home' && (
        <div className="container mx-auto px-4 py-2">
          <nav className="flex items-center space-x-2 text-sm text-purple-700">
            {getBreadcrumb().map((crumb, index) => (
              <React.Fragment key={crumb.page}>
                <button onClick={() => handlePageChange(crumb.page)} className="hover:text-purple-500 transition-colors">{crumb.label}</button>
                {index < getBreadcrumb().length - 1 && <span className="text-purple-400">/</span>}
              </React.Fragment>
            ))}
          </nav>
        </div>
      )}

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        {renderPage()}
      </main>

      {/* Recently Viewed */}
      {recentlyViewed.length > 0 && currentPage !== 'home' && (
        <div className="container mx-auto px-4 pb-8">
          <div className="bg-white rounded-xl shadow-md p-6 border border-gray-200">
            <h3 className="text-lg font-semibold text-black mb-4">Recently Viewed</h3>
            <div className="flex flex-wrap gap-3">
              {recentlyViewed.map((page) => (
                <button
                  key={page}
                  onClick={() => handlePageChange(page)}
                  className="px-4 py-2 bg-blue-100 text-black rounded-full text-sm font-medium hover:bg-blue-200 transition-colors"
                >
                  {page.charAt(0).toUpperCase() + page.slice(1).replace('-', ' ')}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Footer */}
      <footer className="bg-gradient-to-r from-blue-900 via-purple-900 to-blue-950 text-white py-12">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <GraduationCap className="w-6 h-6 text-white" />
                <span className="font-bold text-white">CareerCompass</span>
              </div>
              <p className="text-purple-200 text-sm">
                Guiding your career journey with personalized insights and resources.
              </p>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="font-semibold mb-3">Quick Links</h4>
              <ul className="space-y-2 text-sm text-purple-200">
                <li>
                  <button
                    onClick={() => handlePageChange('career-bank')}
                    className="hover:text-white transition-colors"
                  >
                    Career Bank
                  </button>
                </li>
                <li>
                  <button
                    onClick={() => handlePageChange('resources')}
                    className="hover:text-white transition-colors"
                  >
                    Resources
                  </button>
                </li>
                <li>
                  <button
                    onClick={() => handlePageChange('contact')}
                    className="hover:text-white transition-colors"
                  >
                    Contact
                  </button>
                </li>
              </ul>
            </div>

            {/* Support */}
            <div>
              <h4 className="font-semibold mb-3">Support</h4>
              <ul className="space-y-2 text-sm text-purple-200">
                <li>
                  <button
                    onClick={() => handlePageChange('feedback')}
                    className="hover:text-white transition-colors"
                  >
                    Feedback
                  </button>
                </li>
                <li>
                  <button
                    onClick={() => handlePageChange('about')}
                    className="hover:text-white transition-colors"
                  >
                    About Us
                  </button>
                </li>
              </ul>
            </div>

            {/* Connect */}
            <div>
              <h4 className="font-semibold mb-3">Connect</h4>
              <ul className="space-y-2 text-sm text-purple-200 mb-4">
                <li className="flex items-center space-x-2">
                  <Phone className="w-4 h-4" />
                  <span>(+022) 2108318</span>
                </li>
                <li className="flex items-center space-x-2">
                  <Mail className="w-4 h-4" />
                  <span>support@careercompass.com</span>
                </li>
              </ul>
              <div className="flex space-x-4 text-purple-200">
                <a href="https://www.facebook.com/"><Facebook className="w-5 h-5 hover:text-white" /></a>
                <a href="https://x.com/"><Twitter className="w-5 h-5 hover:text-white" /></a>
                <a href="https://www.instagram.com/"><Instagram className="w-5 h-5 hover:text-white" /></a>
                <a href="https://pk.linkedin.com/"><Linkedin className="w-5 h-5 hover:text-white" /></a>
              </div>
            </div>
          </div>

          <div className="border-t border-purple-700 mt-8 pt-8 text-center text-purple-200 text-sm">
            <p className="flex items-center justify-center gap-1">
              &copy; 2024 CareerCompass. All rights reserved. Made with
              <Heart className="w-4 h-4 text-red-500 inline-block" /> by Aptech Students.
            </p>
          </div>
        </div>
      </footer>


      {/* SignIn Modal */}
      {signInOpen && (
        <SignIn
          onSignInSuccess={(username) => {
            setUsername(username);
            handlePageChange('home');
            setSignInOpen(false);
          }}
          isOpen={signInOpen}
          onClose={() => setSignInOpen(false)}
        />
      )}
    </div>
  );
}

export default App;
