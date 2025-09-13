import React, { useState } from 'react';
import {
  Home, Building, Brain, Play, Trophy, Library,
  MessageCircle, GraduationCap, Bookmark, User, Menu, X
} from 'lucide-react';
import type { UserType } from '../App';

interface NavigationProps {
  userType: UserType;
  currentPage: string;
  onPageChange: (page: string) => void;
}

const Navigation: React.FC<NavigationProps> = ({ userType, currentPage, onPageChange }) => {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const getMenuItems = () => {
    const baseItems = [
      { id: 'home', label: 'Home', icon: Home },
      { id: 'career-bank', label: 'Career Bank', icon: Building },
      { id: 'interest-quiz', label: 'Interest Quiz', icon: Brain },
      { id: 'multimedia', label: 'Multimedia Guidance', icon: Play },
      { id: 'success-stories', label: 'Success Stories', icon: Trophy },
      { id: 'resources', label: 'Resource Library', icon: Library },
      { id: 'feedback', label: 'Feedback', icon: MessageCircle },
      { id: 'bookmarks', label: 'Bookmarks', icon: Bookmark },
    ];

    if (userType === 'graduate' || userType === 'professional') {
      baseItems.splice(-2, 0, {
        id: 'admission-coaching',
        label: 'Admission & Coaching',
        icon: GraduationCap,
      });
    }

    // buttons
    baseItems.push(
      { id: 'about', label: 'About', icon: User },
      { id: 'contact', label: 'Contact Us', icon: MessageCircle },
      { id: 'sign-in', label: 'Sign In', icon: User }
    );

    return baseItems;
  };

  const menuItems = getMenuItems();

  return (
    <>
      {/* Top Bar with Logo + Toggle Button */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-50">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">

          <div className="flex items-center gap-4">
            <button
              onClick={() => setSidebarOpen(true)}
              className="p-2 rounded-md hover:bg-gray-100"
              aria-label="Open menu"
            >
              <Menu className="w-6 h-6 text-gray-700" />
            </button>

            <button
              onClick={() => onPageChange('home')}
              className="text-lg font-bold hover:text-blue-600 transition-colors"
            >
              Career Compass
            </button>
          </div>
        </div>
      </header>

      {/* Sidebar */}
      {sidebarOpen && (
        <div className="fixed inset-0 z-50 flex">

          <div
            className="fixed inset-0 bg-black/50"
            onClick={() => setSidebarOpen(false)}
          />

          <div className="relative w-72 bg-white shadow-xl h-full flex flex-col">
            <div className="flex items-center justify-between px-4 py-3 border-b">
              <h2 className="text-lg font-semibold">Menu</h2>
              <button onClick={() => setSidebarOpen(false)}>
                <X className="w-5 h-5" />
              </button>
            </div>
            <nav className="p-4 space-y-2 flex-1 overflow-y-auto">
              {menuItems.map((item) => {
                const Icon = item.icon;
                const isActive = currentPage === item.id;

                return (
                  <button
                    key={item.id}
                    onClick={() => {
                      if (item.id === 'sign-in') {
                        onPageChange('sign-in');
                      } else {
                        onPageChange(item.id);
                      }

                      setSidebarOpen(false);
                    }}
                    className={`
                      flex items-center gap-3 w-full text-left px-3 py-2 rounded-md font-medium text-sm transition
                      ${isActive
                        ? 'bg-blue-100 text-blue-700 shadow-sm'
                        : 'text-slate-600 hover:text-blue-600 hover:bg-blue-50'
                      }
                    `}
                  >
                    <Icon className="w-5 h-5" />
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </nav>
          </div>
        </div>
      )}
    </>
  );
};

export default Navigation;
