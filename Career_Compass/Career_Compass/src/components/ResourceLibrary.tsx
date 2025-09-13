import React, { useState, useEffect } from 'react';
import { Library, Search, BookOpen, FileText, CheckSquare, Video, BookmarkPlus } from 'lucide-react';
import type { UserType, BookmarkItem } from '../App';

interface Resource {
  id: string;
  title: string;
  description: string;
  type: 'article' | 'ebook' | 'checklist' | 'webinar';
  category: string;
  url: string;
  duration?: string;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
}

interface ResourceLibraryProps {
  userType: UserType;
  userName: string;
  onBookmark: (item: BookmarkItem) => void;
}

const ResourceLibrary: React.FC<ResourceLibraryProps> = ({ userType, userName, onBookmark }) => {
  const [selectedType, setSelectedType] = useState('all');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [bookmarkedItems, setBookmarkedItems] = useState<Set<string>>(new Set());

  useEffect(() => {
    const storedBookmarks = localStorage.getItem(`bookmarks_${userType}_${userName}`);
    if (storedBookmarks) {
      setBookmarkedItems(new Set(JSON.parse(storedBookmarks)));
    } else {
      setBookmarkedItems(new Set()); // reset if userName changes
    }
  }, [userType, userName]);

  const resources: Resource[] = [
    {
      id: '1',
      title: 'Complete Guide to Resume Writing',
      description:
        'A comprehensive guide covering everything from resume structure to industry-specific tips for creating compelling resumes that get noticed.',
      type: 'ebook',
      category: 'Career Development',
      url: 'https://assets.ctfassets.net/zqmhp5i8t0xx/1K3FXxbYnmySsUkEOggyIQ/fa2e358dbf4c77e028bdd59ba752fd0b/ResumeBook.pdf',  // Real ebook URL found :contentReference[oaicite:0]{index=0}
      difficulty: 'Beginner',
    },
    {
      id: '2',
      title: 'Interview Preparation Checklist',
      description:
        'Step-by-step checklist covering research, preparation, questions to ask, and follow-up strategies for successful job interviews.',
      type: 'checklist',
      category: 'Interview Skills',
      url: 'https://www.byupathway.edu/career-services/resources/job-interview-checklist?utm_source=chatgpt.com',
      difficulty: 'Beginner',
    },
    {
      id: '3',
      title: 'Mastering Technical Interviews',
      description:
        'Advanced strategies for technical interviews including coding challenges, system design, and behavioral questions for tech roles.',
      type: 'webinar',
      category: 'Technology',
      url: 'https://www.youtube.com/watch?v=-LVmKNvflnY',
      duration: '90 min',
      difficulty: 'Advanced',
    },
    {
      id: '4',
      title: 'Networking Like a Pro',
      description:
        'Learn effective networking strategies, both online and offline, to build meaningful professional relationships and advance your career.',
      type: 'article',
      category: 'Professional Skills',
      url: 'https://hbr.org/2023/03/a-beginners-guide-to-networking',
      difficulty: 'Intermediate',
    },
    {
      id: '5',
      title: 'Salary Negotiation Tactics',
      description:
        'Evidence-based strategies for negotiating salary, benefits, and other compensation elements to maximize your earning potential.',
      type: 'ebook',
      category: 'Career Development',
      url: 'https://mytuck.dartmouth.edu/s/1353/images/gid5/editor_documents/career_resources/careers/paycheck_final_w_cover.pdf?utm_source=chatgpt.com',
      difficulty: 'Intermediate',
    },
    {
      id: '6',
      title: 'LinkedIn Optimization Guide',
      description: 'Complete guide to creating a compelling LinkedIn profile that attracts recruiters and builds your professional brand.',
      type: 'article',
      category: 'Professional Skills',
      url: 'https://www.linkedin.com/business/sales/blog/profile-best-practices/17-steps-to-a-better-linkedin-profile-in-2017',
      difficulty: 'Beginner',
    },
    {
      id: '7',
      title: 'Career Change Roadmap',
      description:
        'Strategic approach to changing careers including skills assessment, transition planning, and overcoming common challenges.',
      type: 'ebook',
      category: 'Career Development',
      url: 'https://my.cgu.edu/career-development/wp-content/uploads/sites/8/2020/07/CareerRoadmap-2018-fillable.pdf',
      difficulty: 'Intermediate',
    },
    {
      id: '8',
      title: 'Remote Work Success Strategies',
      description:
        'Best practices for thriving in remote work environments, maintaining productivity, and building remote professional relationships.',
      type: 'webinar',
      category: 'Professional Skills',
      url: 'https://www.youtube.com/watch?v=JaKlKR9efjs',
      duration: '60 min',
      difficulty: 'Beginner',
    },
    {
      id: '9',
      title: 'Personal Branding for Professionals',
      description:
        'Build a strong personal brand that differentiates you in the marketplace and attracts career opportunities.',
      type: 'article',
      category: 'Career Development',
      url: 'https://online.hbs.edu/blog/post/personal-branding-at-work',
      difficulty: 'Intermediate',
    },
    {
      id: '10',
      title: 'First 90 Days in a New Job',
      description:
        'Checklist and strategies for making a strong impression and setting yourself up for success in your first three months.',
      type: 'checklist',
      category: 'Career Development',
      url: 'https://www.indeed.com/career-advice/starting-new-job/30-60-90-day-plan',
      difficulty: 'Beginner',
    },
  ];

  const types = ['all', 'article', 'ebook', 'checklist', 'webinar'];
  const categories = ['all', ...new Set(resources.map((resource) => resource.category))];

  const filteredResources = resources.filter((resource) => {
    const matchesType = selectedType === 'all' || resource.type === selectedType;
    const matchesCategory = selectedCategory === 'all' || resource.category === selectedCategory;
    const matchesSearch =
      searchTerm === '' ||
      resource.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      resource.description.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesType && matchesCategory && matchesSearch;
  });

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'article':
        return <FileText className="w-5 h-5" />;
      case 'ebook':
        return <BookOpen className="w-5 h-5" />;
      case 'checklist':
        return <CheckSquare className="w-5 h-5" />;
      case 'webinar':
        return <Video className="w-5 h-5" />;
      default:
        return <FileText className="w-5 h-5" />;
    }
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'article':
        return 'bg-blue-100 text-blue-700';
      case 'ebook':
        return 'bg-green-100 text-green-700';
      case 'checklist':
        return 'bg-orange-100 text-orange-700';
      case 'webinar':
        return 'bg-purple-100 text-purple-700';
      default:
        return 'bg-gray-100 text-gray-700';
    }
  };

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'Beginner':
        return 'bg-green-100 text-green-800';
      case 'Intermediate':
        return 'bg-yellow-100 text-yellow-800';
      case 'Advanced':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const handleBookmark = (resource: Resource) => {
    const updated = new Set(bookmarkedItems);
    if (updated.has(resource.id)) {
      updated.delete(resource.id);
    } else {
      updated.add(resource.id);
      onBookmark({
        id: resource.id,
        type: 'resource',
        title: resource.title,
        description: resource.description,
      });
    }
    setBookmarkedItems(updated);
    localStorage.setItem(`bookmarks_${userType}`, JSON.stringify(Array.from(updated)));
  };

  return (
    <div className="max-w-7xl mx-auto">
      <div className="mb-8">
        <div className="flex items-center space-x-3 mb-4">
          <div className="bg-gradient-to-r from-blue-500 to-purple-500 p-3 rounded-full shadow-lg">
            <Library className="w-10 h-10 text-white" />
          </div>
          <h1 className="text-3xl font-bold text-slate-800">Resource Library</h1>
        </div>

        <p className="text-slate-600 mb-6">
          Access expert guidance, tools, and resources to accelerate your career growth. Curated for{' '}
          {userType === 'student' && 'students preparing for their professional journey'}
          {userType === 'graduate' && 'recent graduates entering the job market'}
          {userType === 'professional' && 'professionals looking to advance their careers'}
        </p>

        {/* Search and Filters */}
        <div className="flex flex-col lg:flex-row gap-4 mb-6">
          <div className="flex-1">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Search resources..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-3 rounded-lg border border-gray-200 focus:ring-4 focus:ring-blue-100 focus:border-blue-500 transition-all outline-none"
              />
            </div>
          </div>

          <div className="flex gap-4">
            <select
              value={selectedType}
              onChange={(e) => setSelectedType(e.target.value)}
              className="px-4 py-3 rounded-lg border border-gray-200 focus:ring-4 focus:ring-blue-100 focus:border-blue-500 transition-all outline-none bg-white"
            >
              {types.map((type) => (
                <option key={type} value={type}>
                  {type === 'all' ? 'All Types' : type.charAt(0).toUpperCase() + type.slice(1)}
                </option>
              ))}
            </select>

            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="px-4 py-3 rounded-lg border border-gray-200 focus:ring-4 focus:ring-blue-100 focus:border-blue-500 transition-all outline-none bg-white"
            >
              {categories.map((category) => (
                <option key={category} value={category}>
                  {category === 'all' ? 'All Categories' : category}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Resource Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredResources.map((resource) => (
          <div
            key={resource.id}
            className="bg-white rounded-xl shadow-sm hover:shadow-lg transition-shadow border border-gray-100 flex flex-col h-full min-h-[400px] p-6 transform hover:-translate-y-1 hover:scale-102 transition-transform duration-300 ease-in-out"
          >
            <div className="flex flex-col flex-1">
              {/* Type & Bookmark */}
              <div className="flex items-start justify-between mb-6">
                <div className={`flex items-center space-x-3 px-3 py-2 rounded-lg ${getTypeColor(resource.type)}`}>
                  {getTypeIcon(resource.type)}
                  <span className="text-xl font-bold capitalize">{resource.type}</span>
                </div>

                <button
                  onClick={() => handleBookmark(resource)}
                  className={`p-2 rounded-lg transition-colors ${bookmarkedItems.has(resource.id)
                      ? 'bg-yellow-100 text-yellow-600'
                      : 'hover:bg-blue-50 text-slate-400 hover:text-blue-600'
                    }`}
                >
                  <BookmarkPlus
                    className={`w-5 h-5 ${bookmarkedItems.has(resource.id) ? 'fill-current' : ''}`}
                  />
                </button>
              </div>

              {/* Title */}
              <h3 className="text-lg font-bold text-slate-800 mb-3 leading-tight">{resource.title}</h3>

              {/* Description */}
              <p className="text-slate-600 text-sm mb-6 leading-relaxed">{resource.description}</p>

              {/* Category & Difficulty */}
              <div className="flex items-center justify-between mb-4">
                <span className="inline-block px-2 py-1 bg-blue-100 text-blue-700 text-xs font-medium rounded-full">
                  {resource.category}
                </span>

                <span
                  className={`inline-block px-2 py-1 text-xs font-medium rounded-full ${getDifficultyColor(
                    resource.difficulty
                  )}`}
                >
                  {resource.difficulty}
                </span>
              </div>

              {/* Duration */}
              {resource.duration && (
                <div className="text-sm text-slate-500 mb-4">Duration: {resource.duration}</div>
              )}

              {/* Button at bottom */}
              <div className="mt-auto">
                <a
                  href={resource.url}
                  className="w-full bg-blue-600 text-white px-4 py-3 rounded-lg text-sm font-medium text-center hover:bg-blue-700 transition-colors flex items-center justify-center space-x-2 min-h-[44px]"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <span>Access Resource</span>
                  {getTypeIcon(resource.type)}
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>

      {filteredResources.length === 0 && (
        <div className="text-center py-12">
          <div className="text-4xl mb-4">📚</div>
          <h3 className="text-xl font-semibold text-slate-800 mb-2">No resources found</h3>
          <p className="text-slate-600">Try adjusting your search or filter criteria.</p>
        </div>
      )}

      {/* Featured Collection */}
      <div className="mt-12 bg-gradient-to-r from-green-50 to-blue-50 rounded-xl p-8 border border-green-200">
        <h2 className="text-2xl font-bold text-slate-800 mb-6">📖 Featured Collection</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition-shadow border border-gray-100 flex flex-col h-full min-h-[300px]">
            <h3 className="font-semibold text-slate-800 text-lg mb-3">Career Starter Pack</h3>
            <p className="text-slate-600 text-base mb-4 leading-relaxed">Essential resources for beginning your career journey</p>
            <ul className="text-sm text-slate-500 space-y-2 flex-1">
              <li>• Resume Writing Guide</li>
              <li>• Interview Preparation</li>
              <li>• LinkedIn Optimization</li>
            </ul>
          </div>
          <div className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition-shadow border border-gray-100 flex flex-col h-full min-h-[300px]">
            <h3 className="font-semibold text-slate-800 text-lg mb-3">Professional Growth Kit</h3>
            <p className="text-slate-600 text-base mb-4 leading-relaxed">Advanced resources for career advancement</p>
            <ul className="text-sm text-slate-500 space-y-2 flex-1">
              <li>• Salary Negotiation</li>
              <li>• Leadership Development</li>
              <li>• Personal Branding</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ResourceLibrary;
