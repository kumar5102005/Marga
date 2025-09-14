import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Code, Stethoscope, Briefcase, Palette, Scale, GraduationCap, 
  ChevronRight, ArrowRight, Star, TrendingUp, Users, DollarSign,
  Clock, Award, MapPin, Filter, Brain, Sparkles, BookOpen, Building2
} from 'lucide-react';
import { Button } from './ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { UserData, Career } from '../App';

interface CareerPathsProps {
  userData: UserData;
  onSelectCareer: (career: Career) => void;
}

// Class 10 career options (after 10th grade)
const class10Careers: Career[] = [
  {
    id: 'science-stream',
    title: 'Science Stream (PCM)',
    description: 'Physics, Chemistry, Mathematics - Gateway to engineering and technology careers',
    requiredStreams: ['Science PCM'],
    entranceExams: ['Board Exams', 'Olympiads'],
    colleges: ['Kendriya Vidyalaya', 'Navodaya Vidyalaya', 'DPS', 'State Boards'],
    averageSalary: 'Foundation for ₹6-25 LPA careers',
    growthRate: '25%',
    relatedCareers: ['Engineer', 'Scientist', 'Researcher', 'Doctor (with Biology)']
  },
  {
    id: 'science-stream-pcb',
    title: 'Science Stream (PCB)',
    description: 'Physics, Chemistry, Biology - Path to medical and life sciences',
    requiredStreams: ['Science PCB'],
    entranceExams: ['Board Exams', 'Biology Olympiad'],
    colleges: ['Kendriya Vidyalaya', 'Navodaya Vidyalaya', 'CBSE Schools'],
    averageSalary: 'Foundation for ₹8-30 LPA careers',
    growthRate: '20%',
    relatedCareers: ['Doctor', 'Researcher', 'Biotechnologist', 'Pharmacist']
  },
  {
    id: 'commerce-stream',
    title: 'Commerce Stream',
    description: 'Business, Economics, Accounting - Foundation for business careers',
    requiredStreams: ['Commerce'],
    entranceExams: ['Board Exams', 'Commerce Competitions'],
    colleges: ['DPS', 'Ryan International', 'State Board Schools'],
    averageSalary: 'Foundation for ₹4-20 LPA careers',
    growthRate: '18%',
    relatedCareers: ['CA', 'Business Analyst', 'Banker', 'Entrepreneur']
  },
  {
    id: 'arts-stream',
    title: 'Arts/Humanities Stream',
    description: 'Literature, History, Psychology - Gateway to creative and social careers',
    requiredStreams: ['Arts'],
    entranceExams: ['Board Exams', 'Creative Competitions'],
    colleges: ['Kendriya Vidyalaya', 'State Board Schools', 'CBSE Schools'],
    averageSalary: 'Foundation for ₹3-15 LPA careers',
    growthRate: '15%',
    relatedCareers: ['Lawyer', 'Journalist', 'Designer', 'Civil Servant']
  },
  {
    id: 'vocational-training',
    title: 'Vocational Training',
    description: 'Skill-based training in various trades and technical fields',
    requiredStreams: ['Any'],
    entranceExams: ['Skill Tests', 'Aptitude Tests'],
    colleges: ['ITI', 'Polytechnic', 'Skill Development Centers'],
    averageSalary: '₹2-8 LPA',
    growthRate: '12%',
    relatedCareers: ['Technician', 'Electrician', 'Mechanic', 'Computer Operator']
  }
];

// Class 12 career options (after 12th grade)
const class12Careers: Career[] = [
  {
    id: 'software-engineer',
    title: 'Software Engineer',
    description: 'Design and develop software applications and systems',
    requiredStreams: ['Science (PCM)', 'Computer Science'],
    entranceExams: ['JEE Main', 'BITSAT', 'VITEEE', 'State CETs'],
    colleges: ['IIT Delhi', 'IIT Bombay', 'NIT Trichy', 'BITS Pilani'],
    averageSalary: '₹6-25 LPA',
    growthRate: '22%',
    relatedCareers: ['Data Scientist', 'Product Manager', 'DevOps Engineer']
  },
  {
    id: 'doctor',
    title: 'Medical Doctor',
    description: 'Diagnose and treat patients, promote health and wellness',
    requiredStreams: ['Science (PCB)'],
    entranceExams: ['NEET UG', 'AIIMS', 'JIPMER'],
    colleges: ['AIIMS Delhi', 'CMC Vellore', 'KGMU', 'Government Medical Colleges'],
    averageSalary: '₹8-30 LPA',
    growthRate: '15%',
    relatedCareers: ['Surgeon', 'Pediatrician', 'Research Scientist']
  },
  {
    id: 'chartered-accountant',
    title: 'Chartered Accountant',
    description: 'Financial planning, auditing, and business advisory services',
    requiredStreams: ['Commerce', 'Any'],
    entranceExams: ['CA Foundation', 'CPT'],
    colleges: ['ICAI Centers', 'Commerce Colleges'],
    averageSalary: '₹6-20 LPA',
    growthRate: '8%',
    relatedCareers: ['Finance Manager', 'Tax Consultant', 'Investment Banker']
  },
  {
    id: 'data-scientist',
    title: 'Data Scientist',
    description: 'Analyze complex data to help organizations make decisions',
    requiredStreams: ['Science (PCM)', 'Computer Science', 'Statistics'],
    entranceExams: ['JEE Main', 'University Entrance'],
    colleges: ['IIT Kharagpur', 'ISI Kolkata', 'Delhi University'],
    averageSalary: '₹8-25 LPA',
    growthRate: '35%',
    relatedCareers: ['Machine Learning Engineer', 'Business Analyst', 'Research Scientist']
  },
  {
    id: 'civil-services',
    title: 'Civil Services (IAS/IPS)',
    description: 'Administrative and policy-making roles in government',
    requiredStreams: ['Any'],
    entranceExams: ['UPSC CSE', 'State PSC'],
    colleges: ['Any Graduate College', 'Delhi University', 'JNU'],
    averageSalary: '₹8-15 LPA + Benefits',
    growthRate: '5%',
    relatedCareers: ['Diplomat', 'Policy Analyst', 'Administrator']
  },
  {
    id: 'lawyer',
    title: 'Legal Advocate',
    description: 'Represent clients and provide legal advice',
    requiredStreams: ['Any'],
    entranceExams: ['CLAT', 'AILET', 'LSAT India'],
    colleges: ['NLSIU Bangalore', 'NALSAR Hyderabad', 'Government Law Colleges'],
    averageSalary: '₹4-20 LPA',
    growthRate: '10%',
    relatedCareers: ['Corporate Lawyer', 'Judge', 'Legal Consultant']
  },
  {
    id: 'digital-marketing',
    title: 'Digital Marketing Specialist',
    description: 'Online marketing, social media, and brand promotion',
    requiredStreams: ['Any'],
    entranceExams: ['University Entrance', 'Certification Courses'],
    colleges: ['Delhi University', 'Mumbai University', 'Private Colleges'],
    averageSalary: '₹3-12 LPA',
    growthRate: '30%',
    relatedCareers: ['Content Creator', 'Brand Manager', 'Social Media Manager']
  },
  {
    id: 'graphic-designer',
    title: 'Graphic Designer',
    description: 'Create visual concepts to communicate ideas and inspire',
    requiredStreams: ['Any with portfolio'],
    entranceExams: ['NIFT', 'NID', 'Portfolio Review'],
    colleges: ['NID Ahmedabad', 'NIFT Delhi', 'Government Art Colleges'],
    averageSalary: '₹3-10 LPA',
    growthRate: '13%',
    relatedCareers: ['UI/UX Designer', 'Brand Designer', 'Illustrator']
  }
];

// Location-based government colleges data
const locationBasedColleges = {
  'Delhi': {
    '10': ['Kendriya Vidyalaya Pusa', 'Sarvodaya Bal Vidyalaya', 'GBSSS'],
    '12': ['Delhi University', 'JNU', 'IIT Delhi', 'AIIMS Delhi', 'Jamia Millia Islamia']
  },
  'Mumbai': {
    '10': ['Kendriya Vidyalaya INS Hamla', 'Mumbai Public School'],
    '12': ['IIT Bombay', 'Mumbai University', 'TISS Mumbai', 'Government Medical College']
  },
  'Bangalore': {
    '10': ['Kendriya Vidyalaya Malleswaram', 'Navodaya Vidyalaya'],
    '12': ['IISc Bangalore', 'NLSIU Bangalore', 'RV College', 'Government Medical College']
  },
  'Chennai': {
    '10': ['Kendriya Vidyalaya Adyar', 'DAV School'],
    '12': ['IIT Madras', 'Anna University', 'CMC Vellore', 'Government Arts College']
  },
  'Hyderabad': {
    '10': ['Kendriya Vidyalaya Secunderabad', 'Navodaya Vidyalaya'],
    '12': ['IIT Hyderabad', 'NALSAR Hyderabad', 'Osmania University', 'Government Medical College']
  },
  'Kolkata': {
    '10': ['Kendriya Vidyalaya Salt Lake', 'Navodaya Vidyalaya'],
    '12': ['IIT Kharagpur', 'Presidency University', 'ISI Kolkata', 'Calcutta University']
  },
  'Pune': {
    '10': ['Kendriya Vidyalaya Khadki', 'Navodaya Vidyalaya'],
    '12': ['IIT Pune', 'Pune University', 'ILS Pune', 'Government College of Engineering']
  }
};

const careerIcons: { [key: string]: any } = {
  'software-engineer': Code,
  'doctor': Stethoscope,
  'data-scientist': TrendingUp,
  'chartered-accountant': DollarSign,
  'civil-services': Building2,
  'lawyer': Scale,
  'digital-marketing': Users,
  'graphic-designer': Palette,
  'science-stream': GraduationCap,
  'science-stream-pcb': Stethoscope,
  'commerce-stream': Briefcase,
  'arts-stream': BookOpen,
  'vocational-training': Award
};

export function CareerPaths({ userData, onSelectCareer }: CareerPathsProps) {
  const [selectedFilter, setSelectedFilter] = useState('ai-recommended');
  const [hoveredCareer, setHoveredCareer] = useState<string | null>(null);
  const [selectedPath, setSelectedPath] = useState<string | null>(null);

  const getCurrentCareers = () => {
    return userData.class === '10' ? class10Careers : class12Careers;
  };

  const getLocationBasedColleges = () => {
    const userLocation = userData.location?.city || 'Delhi';
    const colleges = locationBasedColleges[userLocation as keyof typeof locationBasedColleges];
    return colleges ? colleges[userData.class] || [] : [];
  };

  const getAIRecommendedCareers = () => {
    const careers = getCurrentCareers();
    const { quizResults, goals } = userData;
    
    if (!quizResults || !goals) return careers;

    return careers.map(career => ({
      ...career,
      aiScore: calculateAIScore(career, quizResults, goals),
      aiReasons: getAIReasons(career, quizResults, goals)
    })).sort((a, b) => (b.aiScore || 0) - (a.aiScore || 0));
  };

  const calculateAIScore = (career: Career, quizResults: any, goals: any): number => {
    let score = 50;

    // Interest matching
    if (quizResults.interests.includes('Technology') && career.id.includes('software')) score += 25;
    if (quizResults.interests.includes('Science') && career.id.includes('doctor')) score += 25;
    if (quizResults.interests.includes('Business') && career.id.includes('commerce')) score += 25;
    if (quizResults.interests.includes('Arts') && career.id.includes('arts')) score += 25;

    // Strength matching
    if (quizResults.strengths.includes('Analytical') && ['data-scientist', 'software-engineer'].includes(career.id)) score += 20;
    if (quizResults.strengths.includes('Creative') && ['graphic-designer', 'digital-marketing'].includes(career.id)) score += 20;
    if (quizResults.strengths.includes('Leadership') && ['civil-services', 'chartered-accountant'].includes(career.id)) score += 20;

    // Goal alignment
    if (goals.specificCareers.some((goal: string) => 
      career.title.toLowerCase().includes(goal.toLowerCase()) ||
      career.description.toLowerCase().includes(goal.toLowerCase())
    )) score += 30;

    // Growth rate bonus
    if (parseInt(career.growthRate) > 20) score += 10;

    // Salary potential bonus
    if (career.averageSalary.includes('8-') || career.averageSalary.includes('12-')) score += 10;

    return Math.min(score, 98);
  };

  const getAIReasons = (career: Career, quizResults: any, goals: any): string[] => {
    const reasons = [];
    
    if (quizResults.interests.includes('Technology') && career.id.includes('software')) {
      reasons.push('Matches your interest in Technology');
    }
    if (quizResults.strengths.includes('Analytical') && ['data-scientist', 'software-engineer'].includes(career.id)) {
      reasons.push('Leverages your analytical strengths');
    }
    if (parseInt(career.growthRate) > 20) {
      reasons.push('High growth industry');
    }
    if (goals.specificCareers.some((goal: string) => career.title.toLowerCase().includes(goal.toLowerCase()))) {
      reasons.push('Aligns with your stated goals');
    }

    return reasons;
  };

  const getRelevantCareers = () => {
    const careers = getCurrentCareers();
    
    switch (selectedFilter) {
      case 'ai-recommended':
        return getAIRecommendedCareers();
      case 'high-growth':
        return careers.filter(career => parseInt(career.growthRate) > 15);
      case 'high-salary':
        return careers.filter(career => 
          career.averageSalary.includes('8-') || 
          career.averageSalary.includes('12-') ||
          career.averageSalary.includes('20-')
        );
      default:
        return careers;
    }
  };

  const relevantCareers = getRelevantCareers();
  const locationColleges = getLocationBasedColleges();

  return (
    <div className="min-h-screen p-4 pt-20">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent mb-2">
            Career Paths for Class {userData.class}
          </h1>
          <p className="text-gray-600">
            {userData.class === '10' 
              ? 'Choose your stream for 11th and 12th grade' 
              : 'Explore career options after graduation'
            }
          </p>
          
          {/* AI Insights */}
          <div className="mt-4 p-4 bg-gradient-to-r from-blue-50 to-purple-50 rounded-lg">
            <div className="flex items-center justify-center space-x-2 mb-2">
              <Brain className="w-5 h-5 text-purple-600" />
              <span className="font-medium text-purple-800">AI-Powered Recommendations</span>
              <Sparkles className="w-4 h-4 text-purple-600" />
            </div>
            <p className="text-sm text-purple-700">
              Based on your quiz results and goals, we've personalized these recommendations for you
            </p>
          </div>
        </div>

        {/* Location Info */}
        {userData.location && (
          <div className="mb-6 p-4 bg-green-50 rounded-lg">
            <div className="flex items-center space-x-2 mb-2">
              <MapPin className="w-5 h-5 text-green-600" />
              <span className="font-medium text-green-800">
                Government Colleges near {userData.location.city}
              </span>
            </div>
            <div className="flex flex-wrap gap-2">
              {locationColleges.slice(0, 5).map((college, index) => (
                <Badge key={index} variant="outline" className="border-green-200 text-green-700">
                  {college}
                </Badge>
              ))}
              {locationColleges.length > 5 && (
                <Badge variant="outline" className="border-green-200 text-green-700">
                  +{locationColleges.length - 5} more
                </Badge>
              )}
            </div>
          </div>
        )}

        {/* Filters */}
        <div className="flex flex-wrap items-center justify-between mb-8 gap-4">
          <div className="flex items-center space-x-2">
            <Filter className="w-5 h-5 text-gray-600" />
            <Select value={selectedFilter} onValueChange={setSelectedFilter}>
              <SelectTrigger className="w-48">
                <SelectValue placeholder="Filter careers" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="ai-recommended">🤖 AI Recommended</SelectItem>
                <SelectItem value="all">All Careers</SelectItem>
                <SelectItem value="high-growth">📈 High Growth</SelectItem>
                <SelectItem value="high-salary">💰 High Salary</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* Career Cards */}
        <div className="grid lg:grid-cols-2 xl:grid-cols-3 gap-6">
          {relevantCareers.map((career, index) => {
            const Icon = careerIcons[career.id] || GraduationCap;
            const aiScore = (career as any).aiScore;
            const aiReasons = (career as any).aiReasons || [];
            
            return (
              <motion.div
                key={career.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                onHoverStart={() => setHoveredCareer(career.id)}
                onHoverEnd={() => setHoveredCareer(null)}
              >
                <Card className="h-full border-0 shadow-lg hover:shadow-xl transition-all duration-300 cursor-pointer group">
                  <CardHeader className="pb-4">
                    <div className="flex items-start justify-between">
                      <div className="flex items-center space-x-3">
                        <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-500 rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform">
                          <Icon className="w-6 h-6 text-white" />
                        </div>
                        <div className="flex-1">
                          <CardTitle className="text-lg leading-tight">{career.title}</CardTitle>
                          {aiScore && aiScore > 75 && (
                            <div className="flex items-center space-x-1 mt-1">
                              <Star className="w-4 h-4 text-yellow-500 fill-current" />
                              <span className="text-xs text-yellow-600 font-medium">AI Match: {aiScore}%</span>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  </CardHeader>
                  
                  <CardContent className="space-y-4">
                    <p className="text-gray-600 text-sm">{career.description}</p>
                    
                    {/* AI Reasons */}
                    {aiReasons.length > 0 && (
                      <div className="p-3 bg-blue-50 rounded-lg">
                        <div className="flex items-center space-x-1 mb-2">
                          <Brain className="w-4 h-4 text-blue-600" />
                          <span className="text-xs font-medium text-blue-800">Why this fits you:</span>
                        </div>
                        <ul className="text-xs text-blue-700 space-y-1">
                          {aiReasons.slice(0, 2).map((reason: string, idx: number) => (
                            <li key={idx}>• {reason}</li>
                          ))}
                        </ul>
                      </div>
                    )}

                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div className="flex items-center space-x-2">
                        <TrendingUp className="w-4 h-4 text-green-600" />
                        <span className="text-gray-600">Growth: {career.growthRate}</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <DollarSign className="w-4 h-4 text-blue-600" />
                        <span className="text-gray-600 text-xs">{career.averageSalary}</span>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <div className="flex flex-wrap gap-1">
                        {career.requiredStreams.slice(0, 2).map((stream, idx) => (
                          <Badge key={idx} variant="secondary" className="text-xs">
                            {stream}
                          </Badge>
                        ))}
                      </div>
                    </div>

                    <Button
                      onClick={() => onSelectCareer(career)}
                      className="w-full bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700"
                      size="sm"
                    >
                      Explore Details
                      <ArrowRight className="w-4 h-4 ml-2" />
                    </Button>
                  </CardContent>
                </Card>
              </motion.div>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <div className="mt-12 text-center">
          <div className="p-6 bg-gradient-to-r from-purple-50 to-pink-50 rounded-xl">
            <h3 className="font-semibold text-purple-800 mb-2">Need More Guidance?</h3>
            <p className="text-purple-600 text-sm mb-4">
              Our AI counselor can provide personalized advice based on your complete profile
            </p>
            <Button variant="outline" className="border-purple-200 text-purple-700 hover:bg-purple-100">
              Talk to AI Counselor
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}