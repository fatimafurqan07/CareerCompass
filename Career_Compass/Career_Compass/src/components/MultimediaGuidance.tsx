import React, { useState, useEffect } from 'react';
import { Play, BookOpen, Filter, BookmarkPlus } from 'lucide-react';
import type { UserType, BookmarkItem } from '../App';

interface MediaContent {
  id: string;
  title: string;
  description: string;
  type: 'video' | 'podcast' | 'article';
  category: string;
  duration: string;
  thumbnail: string;
  url: string;
  transcript?: string;
}

interface MultimediaGuidanceProps {
  userType: UserType;
  userName: string; // <--- Added userName prop
  onBookmark: (item: BookmarkItem) => void;
}

const MultimediaGuidance: React.FC<MultimediaGuidanceProps> = ({ userType, userName, onBookmark }) => {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedType, setSelectedType] = useState('all');
  const [bookmarkedItems, setBookmarkedItems] = useState<Set<string>>(new Set());

  useEffect(() => {
    const storedBookmarks = localStorage.getItem(`bookmarks_${userType}_${userName}`);
    if (storedBookmarks) {
      setBookmarkedItems(new Set(JSON.parse(storedBookmarks)));
    } else {
      setBookmarkedItems(new Set()); 
    }
  }, [userType, userName]);

  const mediaContent: MediaContent[] = [
    {
      id: '1',
      title: "Breaking into Tech: A Software Engineer's Journey",
      description: 'Learn from senior software engineer Sarah Chen as she shares her path from bootcamp graduate to tech lead at a Fortune 500 company.',
      type: 'video',
      category: 'Technology',
      duration: '17:16 min',
      thumbnail: 'https://img.youtube.com/vi/avdDEZCcluo/hqdefault.jpg',
      url: 'https://youtu.be/avdDEZCcluo?si=KtjNLGjjDjuKaWDp',
      transcript: 'Full transcript available: Discussion of career transitions, skill development, and networking strategies...'
    },
    {
      id: '2',
      title: 'Healthcare Heroes: Life as a Registered Nurse',
      description: 'Experienced RN Maria Rodriguez discusses the rewards and challenges of nursing, from patient care to career advancement.',
      type: 'video',
      category: 'Healthcare',
      duration: '4:58 min',
      thumbnail: 'https://img.youtube.com/vi/VnNvQvect-U/hqdefault.jpg',
      url: 'https://www.youtube.com/watch?v=VnNvQvect-U&pp=ygUbIExpZmUgYXMgYSBSZWdpc3RlcmVkIE51cnNl',
      transcript: 'Transcript includes insights on nursing education, specializations, and work-life balance...'
    },
    {
      id: '3',
      title: 'The Data Science Revolution',
      description: 'Chief Data Scientist Dr. Kumar explains how data science is transforming industries and what it takes to succeed in this field.',
      type: 'podcast',
      category: 'Technology',
      duration: '1:08:06 min',
      thumbnail: 'https://img.youtube.com/vi/uPg7PEdx7WA/hqdefault.jpg',
      url: 'https://www.youtube.com/watch?v=uPg7PEdx7WA&pp=ygUjdGhlIGRhdGEgc2NpZW5jZSByZXZvbHV0aW9uIHBvZGNhc3Q%3D',
      transcript: 'Podcast covers machine learning trends, essential skills, and career pathways in data science...'
    },
    {
      id: '4',
      title: 'Building Your Professional Brand',
      description: 'Marketing executive Jennifer Lee shares strategies for building a strong professional presence both online and offline.',
      type: 'video',
      category: 'Business',
      duration: '14:07 min',
      thumbnail: 'https://img.youtube.com/vi/iONQNwRHd7Y/hqdefault.jpg',
      url: 'https://www.youtube.com/watch?v=iONQNwRHd7Y&pp=ygUgQnVpbGRpbmcgWW91ciBQcm9mZXNzaW9uYWwgQnJhbmQ%3D'
    },
    {
      id: '5',
      title: 'Entrepreneurship 101: From Idea to Startup',
      description: 'Serial entrepreneur Mike Thompson discusses the journey of building successful startups and lessons learned along the way.',
      type: 'podcast',
      category: 'Business',
      duration: '15:19 min',
      thumbnail: 'https://img.youtube.com/vi/eHJnEHyyN1Y/hqdefault.jpg',
      url: 'https://www.youtube.com/watch?v=eHJnEHyyN1Y&pp=ygUqRW50cmVwcmVuZXVyc2hpcCAxMDE6IEZyb20gSWRlYSB0byBTdGFydHVw'
    },
    {
      id: '6',
      title: 'Creative Careers in the Digital Age',
      description: 'UX Designer Alex Park explores how creative professionals can thrive in technology companies and digital agencies.',
      type: 'video',
      category: 'Design',
      duration: '1:08 min',
      thumbnail: 'https://img.youtube.com/vi/ov32s4o_PyE/hqdefault.jpg',
      url: 'https://www.youtube.com/watch?v=ov32s4o_PyE&pp=ygUrY3JlYXRpdmUgY2FyZWVycyBpbiB0aGUgZGlnaXRhbCBhZ2Ugc3VtbWFyeQ%3D%3D'
    }
  ];

  const categories = ['all', ...new Set(mediaContent.map(content => content.category))];
  const types = ['all', 'video', 'podcast', 'article'];

  const filteredContent = mediaContent.filter(content => {
    const matchesCategory = selectedCategory === 'all' || content.category === selectedCategory;
    const matchesType = selectedType === 'all' || content.type === selectedType;
    return matchesCategory && matchesType;
  });

  const handleBookmark = (content: MediaContent) => {
    const updated = new Set(bookmarkedItems);
    if (updated.has(content.id)) {
      updated.delete(content.id);
    } else {
      updated.add(content.id);
      onBookmark({
        id: content.id,
        type: 'multimedia',
        title: content.title,
        description: content.description
      });
    }
    setBookmarkedItems(updated);
    localStorage.setItem(
      `bookmarks_${userType}_${userName}`,
      JSON.stringify(Array.from(updated))
    );
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'video':
        return <Play className="w-4 h-4" />;
      case 'podcast':
        return <div className="w-4 h-4 bg-purple-600 rounded-full"></div>;
      case 'article':
        return <BookOpen className="w-4 h-4" />;
      default:
        return null;
    }
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'video':
        return 'bg-red-100 text-red-700';
      case 'podcast':
        return 'bg-purple-100 text-purple-700';
      case 'article':
        return 'bg-blue-100 text-blue-700';
      default:
        return 'bg-gray-100 text-gray-700';
    }
  };

  return (
    <div className="max-w-7xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-slate-800 mb-4">Multimedia Guidance</h1>
        <p className="text-slate-600 mb-6">
          Learn from industry professionals and experts through videos, podcasts, and articles tailored for{' '}
          {userType === 'student' && 'students exploring career options'}
          {userType === 'graduate' && 'graduates entering the professional world'}
          {userType === 'professional' && 'professionals seeking career advancement'}
        </p>

        {/* Filters */}
        <div className="flex flex-col sm:flex-row gap-4 mb-6">
          <div className="flex items-center space-x-2">
            <Filter className="w-5 h-5 text-slate-500" />
            <span className="text-sm font-medium text-slate-700">Filters:</span>
          </div>
          
          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="px-4 py-2 rounded-lg border border-gray-200 focus:ring-4 focus:ring-blue-100 focus:border-blue-500 transition-all outline-none bg-white"
          >
            {categories.map(category => (
              <option key={category} value={category}>
                {category === 'all' ? 'All Categories' : category}
              </option>
            ))}
          </select>

          <select
            value={selectedType}
            onChange={(e) => setSelectedType(e.target.value)}
            className="px-4 py-2 rounded-lg border border-gray-200 focus:ring-4 focus:ring-blue-100 focus:border-blue-500 transition-all outline-none bg-white"
          >
            {types.map(type => (
              <option key={type} value={type}>
                {type === 'all' ? 'All Types' : type.charAt(0).toUpperCase() + type.slice(1)}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Content  */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredContent.map((content) => (
          <div
            key={content.id}
            className="bg-white rounded-xl shadow-sm hover:shadow-lg transition-shadow border border-gray-100 overflow-hidden flex flex-col h-full"
          >
            <div className="aspect-video bg-gradient-to-br from-slate-100 to-slate-200 flex items-center justify-center relative">
              
              <img src={content.thumbnail} alt={content.title} className="w-full h-full object-cover" />
              
              <div className="absolute top-4 left-4">
                <span className={`inline-flex items-center space-x-1 px-2 py-1 rounded-full text-xs font-medium ${getTypeColor(content.type)}`}>
                  {getTypeIcon(content.type)}
                  <span>{content.type}</span>
                </span>
              </div>
              <div className="absolute top-4 right-4">
                <button
                  onClick={() => handleBookmark(content)}
                  className={`p-2 rounded-lg transition-colors ${
                    bookmarkedItems.has(content.id)
                      ? "bg-yellow-100 text-yellow-600"
                      : "hover:bg-blue-50 text-slate-400 hover:text-blue-600"
                  }`}
                >
                  <BookmarkPlus
                    className={`w-4 h-4 ${bookmarkedItems.has(content.id) ? "fill-current" : ""}`}
                  />
                </button>
              </div>
              <div className="absolute bottom-4 right-4 bg-black bg-opacity-75 text-white px-2 py-1 rounded text-sm">
                {content.duration}
              </div>
            </div>

            <div className="p-6 flex flex-col flex-1">
              <div className="flex items-center justify-between mb-2">
                <span className="inline-block px-2 py-1 bg-blue-100 text-blue-700 text-xs font-medium rounded-full">
                  {content.category}
                </span>
              </div>

              <h3 className="text-lg font-bold text-slate-800 mb-2 line-clamp-2">
                {content.title}
              </h3>

              <p className="text-slate-600 text-sm mb-4 leading-relaxed line-clamp-3">
                {content.description}
              </p>

              {content.transcript && (
                <div className="mb-4 p-3 bg-slate-50 rounded-lg">
                  <h4 className="text-sm font-semibold text-slate-700 mb-1">Transcript Available</h4>
                  <p className="text-xs text-slate-600 line-clamp-2">{content.transcript}</p>
                </div>
              )}

              <div className="flex space-x-2 mt-auto">
                <a
                  href={content.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 bg-blue-600 text-white px-4 py-2 min-h-[40px] rounded-lg text-sm font-medium text-center hover:bg-blue-700 transition-colors flex items-center justify-center space-x-2"
                >
                  {getTypeIcon(content.type)}
                  <span>
                    {content.type === 'video' ? 'Watch' : content.type === 'podcast' ? 'Listen' : 'Read'}
                  </span>
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>

      {filteredContent.length === 0 && (
        <div className="text-center py-12">
          <div className="text-4xl mb-4">🎬</div>
          <h3 className="text-xl font-semibold text-slate-800 mb-2">No content found</h3>
          <p className="text-slate-600">Try adjusting your filter criteria to see more content.</p>
        </div>
      )}

      {/* Related Suggestions */}
      <div className="mt-12 bg-white rounded-xl shadow-sm p-8 border border-gray-100">
        <h2 className="text-xl font-semibold text-slate-800 mb-4">💡 Recommended for You</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-4 bg-blue-50 rounded-lg">
            <h3 className="font-medium text-blue-800 mb-2">Interview Preparation Series</h3>
            <p className="text-blue-700 text-sm">Master the art of job interviews with our comprehensive video series.</p>
          </div>
          <div className="p-4 bg-green-50 rounded-lg">
            <h3 className="font-medium text-green-800 mb-2">Industry Insider Podcasts</h3>
            <p className="text-green-700 text-sm">Get insider perspectives from professionals across various industries.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MultimediaGuidance;
