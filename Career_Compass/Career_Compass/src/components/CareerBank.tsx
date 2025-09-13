import React, { useState, useEffect } from 'react';
import { Search, Filter, TrendingUp, MapPin, DollarSign, BookmarkPlus } from 'lucide-react';
import type { UserType, BookmarkItem } from '../App';

interface Career {
  id: string;
  title: string;
  description: string;
  skills: string[];
  education: string;
  salary: string;
  industry: string;
  growth: string;
  location: string;
  image: string;
}

interface CareerBankProps {
  userType: UserType;
  userName: string;
  onBookmark: (item: BookmarkItem) => void;
}

const CareerBank: React.FC<CareerBankProps> = ({ userType,userName, onBookmark }) => {
  const [careers, setCareers] = useState<Career[]>([]);
  const [filteredCareers, setFilteredCareers] = useState<Career[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedIndustry, setSelectedIndustry] = useState('all');
  const [sortBy, setSortBy] = useState('title');
  const [bookmarkedIds, setBookmarkedIds] = useState<Set<string>>(new Set());

  // bookmarks whenever userType changes
  useEffect(() => {
      const storedBookmarks = localStorage.getItem(`bookmarks_${userType}_${userName}`);
      if (storedBookmarks) {
        setBookmarkedIds(new Set(JSON.parse(storedBookmarks)));
      } else {
        setBookmarkedIds(new Set()); 
      }
    }, [userType, userName]);

  //  careers
  useEffect(() => {
    const loadCareers = () => {
      const allCareers: Career[] = [
        // ---------------- Technology ----------------
        {
          id: '1',
          title: 'Software Engineer',
          description: 'Design, develop, and maintain software applications and systems using various programming languages and frameworks.',
          skills: ['Programming', 'Problem Solving', 'Algorithms', 'Data Structures'],
          education: 'Bachelor\'s in Computer Science or related field',
          salary: '$70,000 - $150,000',
          industry: 'Technology',
          growth: 'Very High',
          location: 'Remote/Global',
          image: 'https://jessup.edu/wp-content/uploads/2023/12/Differences-Between-Software-Developers-and-Software-Engineers.jpg'
        },
        {
          id: '2',
          title: 'Data Scientist',
          description: 'Analyze complex data sets to derive insights and help organizations make data-driven decisions.',
          skills: ['Statistics', 'Machine Learning', 'Python', 'SQL'],
          education: 'Bachelor\'s/Master\'s in Data Science, Statistics, or related field',
          salary: '$80,000 - $160,000',
          industry: 'Technology',
          growth: 'Very High',
          location: 'Major Cities',
          image: 'https://s44783.pcdn.co/in/wp-content/uploads/sites/3/2022/09/data-science.jpg.optimal.jpg'
        },
        {
          id: '3',
          title: 'UX Designer',
          description: 'Design user-friendly interfaces and experiences for websites, apps, and digital products.',
          skills: ['Design Thinking', 'Prototyping', 'User Research', 'Wireframing'],
          education: 'Bachelor\'s in Design, HCI, or related field',
          salary: '$60,000 - $120,000',
          industry: 'Technology',
          growth: 'Very High',
          location: 'Tech Hubs',
          image: 'https://mondo.com/wp-content/uploads/2022/10/ux-designer-job-description-salary-career-path-2022.jpg'
        },

        // ---------------- Marketing ----------------
        {
          id: '4',
          title: 'Digital Marketing Manager',
          description: 'Develop and execute digital marketing strategies to increase brand awareness and drive sales.',
          skills: ['SEO/SEM', 'Social Media', 'Analytics', 'Content Strategy'],
          education: 'Bachelor\'s in Marketing or related field',
          salary: '$50,000 - $100,000',
          industry: 'Marketing',
          growth: 'High',
          location: 'Global',
          image: 'https://www.isdi.education/es/wp-content/uploads/2024/03/4559-digital20marketing20manager.jpg'
        },
        {
          id: '5',
          title: 'Content Strategist',
          description: 'Plan, create, and manage engaging content strategies for brands and organizations.',
          skills: ['Writing', 'SEO', 'Brand Strategy', 'Analytics'],
          education: 'Bachelor\'s in Marketing, Communications, or related field',
          salary: '$45,000 - $90,000',
          industry: 'Marketing',
          growth: 'High',
          location: 'Agencies & Startups',
          image: 'https://www.mediabistro.com/wp-content/uploads/2017/03/What-Does-a-Content-Strategist-Do.jpg'
        },
        {
          id: '6',
          title: 'Market Research Analyst',
          description: 'Gather and analyze consumer data to help companies understand market trends.',
          skills: ['Data Analysis', 'Surveys', 'Critical Thinking', 'Excel'],
          education: 'Bachelor\'s in Business, Economics, or Marketing',
          salary: '$55,000 - $95,000',
          industry: 'Marketing',
          growth: 'Medium',
          location: 'Research Firms',
          image: 'https://cdn.prod.website-files.com/627cdcca8bc0d22df9b2672f/63eaef09fd6ac839053873b4_Interview%20Questions%20For%20Market%20Research%20Analyst.jpg'
        },

        // ---------------- Healthcare ----------------
        {
          id: '7',
          title: 'Registered Nurse',
          description: 'Provide patient care, administer medications, and support healthcare teams in various settings.',
          skills: ['Patient Care', 'Medical Knowledge', 'Communication', 'Empathy'],
          education: 'Associate or Bachelor\'s in Nursing + License',
          salary: '$60,000 - $90,000',
          industry: 'Healthcare',
          growth: 'High',
          location: 'Hospitals',
          image: 'https://www.phoenix.edu/content/dam/edu/blog/2022/05/group-of-registered-nurses-conversing-704x421.jpg'
        },
        {
          id: '8',
          title: 'Physician',
          description: 'Diagnose illnesses, prescribe treatments, and provide medical care to patients.',
          skills: ['Diagnosis', 'Patient Care', 'Medical Knowledge', 'Empathy'],
          education: 'Doctor of Medicine (MD)',
          salary: '$150,000 - $250,000',
          industry: 'Healthcare',
          growth: 'Very High',
          location: 'Hospitals/Clinics',
          image: 'https://www.aamc.org/sites/default/files/styles/scale_and_crop_1200_x_666/public/WorkforceReport_DoctorAndPatient_1200x666.jpg?itok=Ag5y09KT'
        },
        {
          id: '9',
          title: 'Pharmacist',
          description: 'Dispense medications, provide guidance on safe usage, and support healthcare providers.',
          skills: ['Pharmacology', 'Attention to Detail', 'Communication'],
          education: 'Doctor of Pharmacy (PharmD)',
          salary: '$110,000 - $140,000',
          industry: 'Healthcare',
          growth: 'Stable',
          location: 'Pharmacies',
          image: 'https://bouve.northeastern.edu/wp-content/uploads/2023/05/what-do-pharmacist-do-northeastern-graduate.webp'
        },

        // ---------------- Finance ----------------
        {
          id: '10',
          title: 'Financial Analyst',
          description: 'Evaluate financial data to help businesses make investment decisions and improve profitability.',
          skills: ['Financial Modeling', 'Excel', 'Analysis', 'Reporting'],
          education: 'Bachelor\'s in Finance, Accounting, or Economics',
          salary: '$55,000 - $95,000',
          industry: 'Finance',
          growth: 'Medium',
          location: 'Financial Centers',
          image: 'https://images.squarespace-cdn.com/content/v1/5c1e91b389c172623e535af4/3533e2bf-504c-4f19-bae7-60253b364f9d/How+to+Negotiate+a+Financial+Analyst+Salary.jpg'
        },
        {
          id: '11',
          title: 'Investment Banker',
          description: 'Advise companies on mergers, acquisitions, and capital raising.',
          skills: ['Valuation', 'Financial Modeling', 'Negotiation'],
          education: 'Bachelor\'s/MBA in Finance or Economics',
          salary: '$120,000 - $250,000',
          industry: 'Finance',
          growth: 'High',
          location: 'Major Cities',
          image: 'https://www.businessbecause.com/uploads/default/news/images/56e8fdc0f3781547be08b9e4539003248158b409.png'
        },
        {
          id: '12',
          title: 'Accountant',
          description: 'Prepare and review financial records to ensure accuracy and compliance.',
          skills: ['Accounting', 'Attention to Detail', 'Compliance'],
          education: 'Bachelor\'s in Accounting/Finance',
          salary: '$50,000 - $85,000',
          industry: 'Finance',
          growth: 'Stable',
          location: 'Accounting Firms',
          image: 'https://www.4cornerresources.com/wp-content/uploads/2019/08/accountant-hiring-scaled.jpeg'
        },

        // ---------------- Design ----------------
        {
          id: '13',
          title: 'Graphic Designer',
          description: 'Create visual concepts to communicate ideas through digital and print designs.',
          skills: ['Adobe Creative Suite', 'Typography', 'Creativity'],
          education: 'Bachelor\'s in Graphic Design or related field',
          salary: '$45,000 - $80,000',
          industry: 'Design',
          growth: 'Medium',
          location: 'Studios/Freelance',
          image: 'https://static.vecteezy.com/system/resources/thumbnails/040/724/567/small/ai-generated-creative-designer-engages-with-colorful-design-software-and-graphic-elements-in-modern-workspace-free-photo.jpg'
        },
        {
          id: '14',
          title: 'Interior Designer',
          description: 'Design functional and aesthetically pleasing indoor spaces.',
          skills: ['AutoCAD', 'Creativity', 'Project Management'],
          education: 'Bachelor\'s in Interior Design',
          salary: '$50,000 - $95,000',
          industry: 'Design',
          growth: 'High',
          location: 'Offices/Residential',
          image: 'https://foyr.com/learn/wp-content/uploads/2022/07/why-should-you-choose-interior-design-as-a-career.png'
        },
        {
          id: '15',
          title: 'Product Designer',
          description: 'Design and improve everyday products balancing usability and style.',
          skills: ['3D Modeling', 'User Research', 'Creativity'],
          education: 'Bachelor\'s in Product Design',
          salary: '$65,000 - $120,000',
          industry: 'Design',
          growth: 'High',
          location: 'Tech/Product Companies',
          image: 'https://butteracademy.com/wp-content/uploads/2022/11/free-product-design-courses.jpg'
        },

        // ---------------- Management ----------------
        {
          id: '16',
          title: 'Project Manager',
          description: 'Plan, execute, and oversee projects to ensure goals are met on time and within budget.',
          skills: ['Leadership', 'Communication', 'Time Management', 'Risk Management'],
          education: 'Bachelor\'s in Management, Business, or related field',
          salary: '$70,000 - $120,000',
          industry: 'Management',
          growth: 'High',
          location: 'Corporate Offices',
          image: 'https://media.planview.com/clarizen/wp-content/upload/2017/05/Top-Qualities.jpg'
        },
        {
          id: '17',
          title: 'Operations Manager',
          description: 'Oversee daily operations to ensure efficiency and productivity within organizations.',
          skills: ['Leadership', 'Process Optimization', 'Problem Solving'],
          education: 'Bachelor\'s in Management or Business',
          salary: '$80,000 - $130,000',
          industry: 'Management',
          growth: 'High',
          location: 'Corporate Offices',
          image: 'https://www.snhu.edu/-/media/images/social/og/what-does-operations-manager-do-og.jpg'
        },
        {
          id: '18',
          title: 'Human Resources Manager',
          description: 'Manage recruitment, employee relations, and organizational development.',
          skills: ['Recruitment', 'Communication', 'Conflict Resolution'],
          education: 'Bachelor\'s in HR or Business',
          salary: '$70,000 - $120,000',
          industry: 'Management',
          growth: 'Medium',
          location: 'Companies',
          image: 'https://lsuonline-static.s3.amazonaws.com/media/images/2019/08/09/hr-manager-skills.jpg'
        },

        // ---------------- Engineering ----------------
        {
          id: '19',
          title: 'Mechanical Engineer',
          description: 'Design, analyze, and improve mechanical systems and devices across industries.',
          skills: ['CAD', 'Thermodynamics', 'Problem Solving'],
          education: 'Bachelor\'s in Mechanical Engineering',
          salary: '$65,000 - $110,000',
          industry: 'Engineering',
          growth: 'Medium',
          location: 'Engineering Firms',
          image: 'https://www.3ds.com/assets/invest/2023-02/mechanical-design-vs-mechanical-engineer.jpg'
        },
        {
          id: '20',
          title: 'Civil Engineer',
          description: 'Design and oversee construction of infrastructure like roads, bridges, and buildings.',
          skills: ['AutoCAD', 'Structural Analysis', 'Mathematics'],
          education: 'Bachelor\'s in Civil Engineering',
          salary: '$65,000 - $105,000',
          industry: 'Engineering',
          growth: 'High',
          location: 'Construction Sites',
          image: 'https://images.ctfassets.net/wp1lcwdav1p1/3GgkKundG6WGpPHOPFBdDq/7cba9177de38af6c6fd9f30b7d377a91/Construction-workers-and-architect-looking-at-blueprints-on-construction-site-514311930_5413x3609__1_.jpeg?w=1500&h=680&q=60&fit=fill&f=faces&fm=jpg&fl=progressive'
        },
        {
          id: '21',
          title: 'Electrical Engineer',
          description: 'Design and test electrical systems for buildings, machines, and products.',
          skills: ['Circuit Design', 'Problem Solving', 'Mathematics'],
          education: 'Bachelor\'s in Electrical Engineering',
          salary: '$70,000 - $115,000',
          industry: 'Engineering',
          growth: 'High',
          location: 'Factories & Labs',
          image: 'https://www.excelsior.edu/wp-content/uploads/2024/06/24-1252832_What-can-you-do-with-an-Electrical-Engineering-Technology-degree__1000x568.jpg'
        },

        // ---------------- Media ----------------
        {
          id: '22',
          title: 'Journalist',
          description: 'Research, write, and report on current events for newspapers, TV, radio, or online platforms.',
          skills: ['Writing', 'Research', 'Storytelling'],
          education: 'Bachelor\'s in Journalism or Communications',
          salary: '$40,000 - $85,000',
          industry: 'Media',
          growth: 'Stable',
          location: 'Media Houses',
          image: 'https://cdn.cpdonline.co.uk/wp-content/uploads/2022/09/27091105/1-feature-image-Becoming-a-journalist-scaled.jpg'
        },
        {
          id: '23',
          title: 'Video Editor',
          description: 'Edit and produce videos for TV, film, or online media.',
          skills: ['Adobe Premiere', 'Creativity', 'Attention to Detail'],
          education: 'Bachelor\'s in Media, Film, or related field',
          salary: '$45,000 - $80,000',
          industry: 'Media',
          growth: 'Medium',
          location: 'Studios/Remote',
          image: 'https://d3njjcbhbojbot.cloudfront.net/api/utilities/v1/imageproxy/https://images.ctfassets.net/wp1lcwdav1p1/56KACkKW05xh2bqHsLp4zk/e08b1ea5363f8fb9e850e93b13dd7163/GettyImages-1418210625.jpg?w=1500&h=680&q=60&fit=fill&f=faces&fm=jpg&fl=progressive&auto=format%2Ccompress&dpr=1&w=1000'
        },
        {
          id: '24',
          title: 'Social Media Manager',
          description: 'Manage brand presence and engagement across social media platforms.',
          skills: ['Content Creation', 'Analytics', 'Community Management'],
          education: 'Bachelor\'s in Marketing/Communications',
          salary: '$50,000 - $90,000',
          industry: 'Media',
          growth: 'High',
          location: 'Global',
          image: 'https://sundancecollege.com/wp-content/uploads/2024/10/social-media-manager-managing-social-media-accounts.webp'
        },

        // ---------------- Sales ----------------
        {
          id: '25',
          title: 'Sales Executive',
          description: 'Engage with clients to promote products and services, negotiate deals, and achieve sales targets.',
          skills: ['Negotiation', 'CRM Tools', 'Communication'],
          education: 'Bachelor\'s in Business, Marketing, or related field',
          salary: '$45,000 - $90,000',
          industry: 'Sales',
          growth: 'High',
          location: 'Global',
          image: 'https://media.graphassets.com/9mFgkv3TSySVEOLwtWZT'
        },
        {
          id: '26',
          title: 'Account Executive',
          description: 'Manage client relationships, close deals, and deliver tailored solutions.',
          skills: ['Sales', 'Networking', 'Problem Solving'],
          education: 'Bachelor\'s in Business/Marketing',
          salary: '$50,000 - $100,000',
          industry: 'Sales',
          growth: 'High',
          location: 'Global',
          image: 'https://static.joblist.com/static/job-descriptions/account-executive.jpg'
        },
        {
          id: '27',
          title: 'Retail Manager',
          description: 'Oversee daily store operations, manage staff, and optimize customer experience.',
          skills: ['Leadership', 'Customer Service', 'Organization'],
          education: 'Bachelor\'s in Business/Retail',
          salary: '$40,000 - $85,000',
          industry: 'Sales',
          growth: 'Stable',
          location: 'Stores',
          image: 'https://resources.workable.com/wp-content/uploads/2019/11/retail-1.jpg'
        }
      ];

     
      let userCareers = allCareers;
      if (userType === 'student') {
        userCareers = allCareers;
      } else if (userType === 'graduate') {
        userCareers = allCareers.filter(career =>
          career.education.includes('Bachelor') ||
          career.title.includes('Analyst') ||
          career.title.includes('Designer')
        );
      } else if (userType === 'professional') {
        userCareers = allCareers.map(career => ({
          ...career,
          title: career.title.includes('Manager') ? career.title : `Senior ${career.title}`,
          salary: career.salary.replace(/\$\d+,\d+/, (match) =>
            `$${parseInt(match.replace('$', '').replace(',', '')) + 20000}`
          )
        }));
      }

      setCareers(userCareers);
      setFilteredCareers(userCareers);
    };

    loadCareers();
  }, [userType]);

  // Filter and sort careers
  useEffect(() => {
    let filtered = careers;

    if (searchTerm) {
      filtered = filtered.filter(career =>
        career.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        career.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
        career.skills.some(skill => skill.toLowerCase().includes(searchTerm.toLowerCase()))
      );
    }

    if (selectedIndustry !== 'all') {
      filtered = filtered.filter(career => career.industry === selectedIndustry);
    }

    filtered = [...filtered].sort((a, b) => {
      if (sortBy === 'title') {
        return a.title.localeCompare(b.title);
      } else if (sortBy === 'salary') {
        const salaryA = parseInt(a.salary.match(/\$(\d+),/)?.[1] || '0');
        const salaryB = parseInt(b.salary.match(/\$(\d+),/)?.[1] || '0');
        return salaryB - salaryA;
      }
      return 0;
    });

    setFilteredCareers(filtered);
  }, [careers, searchTerm, selectedIndustry, sortBy]);

  const industries = ['all', ...new Set(careers.map(career => career.industry))];

  // Bookmark handler
  const handleBookmark = (career: Career) => {
    const updated = new Set(bookmarkedIds);
    if (updated.has(career.id)) {
      updated.delete(career.id);
      onBookmark({
        id: career.id,
        type: 'career',
        title: career.title,
        description: career.description,
        removed: true,
      });
    } else {
      updated.add(career.id);
      onBookmark({
        id: career.id,
        type: 'career',
        title: career.title,
        description: career.description,
      });
    }
    setBookmarkedIds(updated);
    localStorage.setItem(`bookmarks_${userType}`, JSON.stringify(Array.from(updated)));
  };

  return (
    <div className="max-w-7xl mx-auto">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-slate-800 mb-4">Career Bank</h1>
        <p className="text-slate-600 mb-6">
          Explore career opportunities tailored for{' '}
          {userType === 'student' && 'students preparing for their future'}
          {userType === 'graduate' && 'recent graduates entering the job market'}
          {userType === 'professional' && 'experienced professionals seeking growth'}
        </p>

        {/* Search and Filters */}
        <div className="flex flex-col md:flex-row gap-4 mb-6">
          <div className="flex-1">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Search careers, skills, or keywords..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-3 rounded-lg border-2 border-purple-700 focus:ring-4 focus:ring-purple-200 focus:border-purple-700 transition-all outline-none"
              />
            </div>
          </div>
          
          <div className="flex gap-4">
            <select
              value={selectedIndustry}
              onChange={(e) => setSelectedIndustry(e.target.value)}
              className="px-4 py-3 rounded-lg border-2 border-purple-700 focus:ring-4 focus:ring-purple-200 focus:border-purple-700 transition-all outline-none bg-white"
            >
              {industries.map(industry => (
                <option key={industry} value={industry}>
                  {industry === 'all' ? 'All Industries' : industry}
                </option>
              ))}
            </select>

            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="px-4 py-3 rounded-lg border-2 border-purple-700 focus:ring-4 focus:ring-purple-200 focus:border-purple-700 transition-all outline-none bg-white"
            >
              <option value="title">Sort by Name</option>
              <option value="salary">Sort by Salary</option>
            </select>
          </div>
        </div>
      </div>

      {/* Career Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredCareers.map((career) => (
          <div key={career.id} className="bg-purple-50 rounded-xl shadow-sm hover:shadow-lg transition-shadow border border-gray-100 overflow-hidden">
            <img src={career.image} alt={career.title} className="w-full h-40 object-cover" />
            <div className="p-6">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h3 className="text-xl font-bold text-slate-800">{career.title}</h3>
                  <span className="inline-block px-2 py-1 bg-blue-100 text-blue-700 text-xs font-medium rounded-full">
                    {career.industry}
                  </span>
                </div>
                <button
                  onClick={() => handleBookmark(career)}
                  className={`p-2 rounded-lg transition-colors ${
                    bookmarkedIds.has(career.id)
                      ? "bg-yellow-100 text-yellow-600"
                      : "hover:bg-blue-50 text-slate-400 hover:text-blue-600"
                  }`}
                >
                  <BookmarkPlus
                    className={`w-5 h-5 ${bookmarkedIds.has(career.id) ? "fill-current" : ""}`}
                  />
                </button>
              </div>

              <p className="text-slate-600 text-sm mb-4 leading-relaxed">{career.description}</p>

              <div className="space-y-3 mb-4">
                <div className="flex items-center space-x-2">
                  <DollarSign className="w-4 h-4 text-green-600" />
                  <span className="text-sm text-slate-700">{career.salary}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <TrendingUp className="w-4 h-4 text-orange-600" />
                  <span className="text-sm text-slate-700">Growth: {career.growth}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <MapPin className="w-4 h-4 text-blue-600" />
                  <span className="text-sm text-slate-700">{career.location}</span>
                </div>
              </div>

              <div className="mb-4">
                <h4 className="text-sm font-semibold text-slate-700 mb-2">Required Skills:</h4>
                <div className="flex flex-wrap gap-2">
                  {career.skills.slice(0, 4).map((skill) => (
                    <span key={skill} className="px-2 py-1 bg-slate-100 text-slate-700 text-xs rounded-md">{skill}</span>
                  ))}
                </div>
              </div>

              <div className="border-t pt-4">
                <p className="text-xs text-slate-500">
                  <strong>Education:</strong> {career.education}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {filteredCareers.length === 0 && (
        <div className="text-center py-12">
          <div className="text-4xl mb-4">🔍</div>
          <h3 className="text-xl font-semibold text-slate-800 mb-2">No careers found</h3>
          <p className="text-slate-600">Try adjusting your search or filter criteria.</p>
        </div>
      )}
    </div>
  );
};

export default CareerBank;