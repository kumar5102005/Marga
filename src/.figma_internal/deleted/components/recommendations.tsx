import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
  TrendingUp, BookOpen, Star, Users, ArrowRight, Zap, Target, Brain, 
  MapPin, Award, Calendar, Clock, DollarSign, Sparkles, CheckCircle,
  Building2, GraduationCap, Lightbulb, Search, MessageCircle
} from 'lucide-react';
import { Button } from './ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';
import { Input } from './ui/input';
import { UserData } from '../App';
import { careerData } from '../utils/simple-api';
import { AIChatbot } from './ai-chatbot';

interface RecommendationsProps {
  userData: UserData;
  onViewCareerPaths: () => void;
}

interface College {
  name: string;
  location: string;
  type: 'Government' | 'Private';
  field: string;
  fees: string;
  rating: number;
  admissionProcess: string;
}

// Enhanced AI recommendation engine
export function Recommendations({ userData, onViewCareerPaths }: RecommendationsProps) {
  const [selectedCategory, setSelectedCategory] = useState('streams');
  const [searchLocation, setSearchLocation] = useState('');
  const [showChatbot, setShowChatbot] = useState(false);

  // AI-powered stream recommendations for Class 10 students
  const getRecommendedStreams = () => {
    const { quizResults, goals } = userData;
    if (!quizResults) return [];

    const streams = [];
    
    // Science PCM Stream
    if (quizResults.scores.analytical > 2 || quizResults.interests.includes('Technology') || quizResults.interests.includes('Science')) {
      streams.push({
        name: 'Science (PCM)',
        description: 'Physics, Chemistry, Mathematics - Gateway to engineering and technology',
        subjects: ['Physics', 'Chemistry', 'Mathematics', 'English'],
        careers: ['Software Engineer', 'Data Scientist', 'Mechanical Engineer', 'Aerospace Engineer'],
        match: calculateStreamMatch('PCM', quizResults, goals),
        aiInsights: getStreamInsights('PCM', quizResults),
        futureScope: '₹6-25 LPA average salary, 22% growth rate',
        topColleges: getLocationBasedColleges('Science'),
        entranceExams: ['JEE Main', 'JEE Advanced', 'BITSAT', 'State CETs']
      });
    }

    // Science PCB Stream  
    if (quizResults.scores.helpful > 2 || quizResults.interests.includes('Science') || quizResults.interests.includes('Healthcare')) {
      streams.push({
        name: 'Science (PCB)',
        description: 'Physics, Chemistry, Biology - Path to medical and life sciences',
        subjects: ['Physics', 'Chemistry', 'Biology', 'English'],
        careers: ['Doctor', 'Researcher', 'Biotechnologist', 'Pharmacist'],
        match: calculateStreamMatch('PCB', quizResults, goals),
        aiInsights: getStreamInsights('PCB', quizResults),
        futureScope: '₹8-30 LPA average salary, 18% growth rate',
        topColleges: getLocationBasedColleges('Medical'),
        entranceExams: ['NEET UG', 'AIIMS', 'JIPMER']
      });
    }

    // Commerce Stream
    if (quizResults.scores.social > 1 || quizResults.interests.includes('Business') || quizResults.interests.includes('Economics')) {
      streams.push({
        name: 'Commerce',
        description: 'Business, Economics, Accounting - Foundation for business careers',
        subjects: ['Accountancy', 'Business Studies', 'Economics', 'English'],
        careers: ['CA', 'Business Analyst', 'Investment Banker', 'Entrepreneur'],
        match: calculateStreamMatch('Commerce', quizResults, goals),
        aiInsights: getStreamInsights('Commerce', quizResults),
        futureScope: '₹4-20 LPA average salary, 15% growth rate',
        topColleges: getLocationBasedColleges('Commerce'),
        entranceExams: ['CA Foundation', 'CS Foundation', 'University Entrance']
      });
    }

    // Arts/Humanities Stream
    if (quizResults.scores.creative > 1 || quizResults.interests.includes('Arts') || quizResults.interests.includes('Literature')) {
      streams.push({
        name: 'Arts/Humanities',
        description: 'Literature, History, Psychology - Gateway to creative and social careers',
        subjects: ['History', 'Political Science', 'Psychology', 'English'],
        careers: ['Lawyer', 'Journalist', 'Civil Servant', 'Designer'],
        match: calculateStreamMatch('Arts', quizResults, goals),
        aiInsights: getStreamInsights('Arts', quizResults),
        futureScope: '₹3-15 LPA average salary, 12% growth rate',
        topColleges: getLocationBasedColleges('Arts'),
        entranceExams: ['CLAT', 'UPSC CSE', 'University Entrance']
      });
    }

    return streams.sort((a, b) => b.match - a.match);
  };

  // AI-powered career recommendations for Class 12 students
  const getRecommendedCareers = () => {
    const { quizResults, goals } = userData;
    if (!quizResults) return [];

    const careers = [];

    // Technology careers
    if (quizResults.interests.includes('Technology') || quizResults.strengths.includes('Analytical')) {
      careers.push({
        title: 'Software Development',
        description: 'Build applications, websites, and software systems',
        match: calculateCareerMatch('Technology', quizResults, goals),
        salary: '₹6-25 LPA',
        growth: '22%',
        skills: ['Programming', 'Problem Solving', 'Logic'],
        colleges: getLocationBasedColleges('Engineering'),
        exams: ['JEE Main', 'BITSAT'],
        aiReason: 'Your analytical skills and technology interest make this a perfect fit'
      });
    }

    // Medical careers
    if (quizResults.interests.includes('Science') || quizResults.strengths.includes('Helpful')) {
      careers.push({
        title: 'Medical Professional',
        description: 'Diagnose, treat, and care for patients',
        match: calculateCareerMatch('Medical', quizResults, goals),
        salary: '₹8-30 LPA',
        growth: '15%',
        skills: ['Empathy', 'Scientific Knowledge', 'Communication'],
        colleges: getLocationBasedColleges('Medical'),
        exams: ['NEET UG', 'AIIMS'],
        aiReason: 'Your interest in helping others aligns with healthcare careers'
      });
    }

    // Business careers
    if (quizResults.interests.includes('Business') || quizResults.strengths.includes('Leadership')) {
      careers.push({
        title: 'Business & Management',
        description: 'Lead teams, make strategic decisions, grow businesses',
        match: calculateCareerMatch('Business', quizResults, goals),
        salary: '₹5-20 LPA',
        growth: '18%',
        skills: ['Leadership', 'Communication', 'Strategy'],
        colleges: getLocationBasedColleges('Management'),
        exams: ['CAT', 'MAT', 'XAT'],
        aiReason: 'Your leadership qualities indicate strong business potential'
      });
    }

    return careers.sort((a, b) => b.match - a.match);
  };

  const calculateStreamMatch = (stream: string, quizResults: any, goals: any): number => {
    let score = 50;
    
    if (stream === 'PCM' && (quizResults.interests.includes('Technology') || quizResults.interests.includes('Science'))) score += 30;
    if (stream === 'PCB' && quizResults.interests.includes('Science')) score += 30;
    if (stream === 'Commerce' && quizResults.interests.includes('Business')) score += 30;
    if (stream === 'Arts' && quizResults.interests.includes('Arts')) score += 30;
    
    if (goals?.specificCareers?.some((career: string) => {
      if (stream === 'PCM') return ['engineer', 'developer', 'scientist'].some(word => career.toLowerCase().includes(word));
      if (stream === 'PCB') return ['doctor', 'medical', 'research'].some(word => career.toLowerCase().includes(word));
      if (stream === 'Commerce') return ['business', 'finance', 'ca'].some(word => career.toLowerCase().includes(word));
      if (stream === 'Arts') return ['lawyer', 'journalist', 'civil'].some(word => career.toLowerCase().includes(word));
      return false;
    })) score += 25;

    return Math.min(score, 98);
  };

  const calculateCareerMatch = (career: string, quizResults: any, goals: any): number => {
    let score = 60;
    
    if (career === 'Technology' && quizResults.interests.includes('Technology')) score += 25;
    if (career === 'Medical' && quizResults.interests.includes('Science')) score += 25;
    if (career === 'Business' && quizResults.interests.includes('Business')) score += 25;
    
    if (goals?.specificCareers?.length > 0) score += 15;
    
    return Math.min(score, 96);
  };

  const getStreamInsights = (stream: string, quizResults: any): string[] => {
    const insights = [];
    
    if (stream === 'PCM' && quizResults.strengths.includes('Analytical')) {
      insights.push('Your analytical thinking aligns perfectly with mathematical concepts');
    }
    if (stream === 'PCB' && quizResults.strengths.includes('Helpful')) {
      insights.push('Your caring nature suits healthcare and life sciences');
    }
    if (stream === 'Commerce' && quizResults.interests.includes('Business')) {
      insights.push('Strong business acumen detected in your responses');
    }
    if (stream === 'Arts' && quizResults.strengths.includes('Creative')) {
      insights.push('Creative thinking will flourish in humanities subjects');
    }
    
    return insights;
  };

  // Enhanced college database with detailed information
  const getAllColleges = (): College[] => {
    return [
      // Delhi colleges
      { name: 'IIT Delhi', location: 'Delhi', type: 'Government', field: 'Engineering', fees: '₹2-3 LPA', rating: 4.8, admissionProcess: 'JEE Advanced' },
      { name: 'Delhi University', location: 'Delhi', type: 'Government', field: 'Arts', fees: '₹5,000-20,000', rating: 4.5, admissionProcess: 'CUET' },
      { name: 'AIIMS Delhi', location: 'Delhi', type: 'Government', field: 'Medical', fees: '₹5,856', rating: 4.9, admissionProcess: 'NEET UG' },
      { name: 'DTU', location: 'Delhi', type: 'Government', field: 'Engineering', fees: '₹1.5 LPA', rating: 4.6, admissionProcess: 'JEE Main' },
      { name: 'SRCC', location: 'Delhi', type: 'Government', field: 'Commerce', fees: '₹30,000', rating: 4.7, admissionProcess: 'CUET' },
      
      // Mumbai colleges
      { name: 'IIT Bombay', location: 'Mumbai', type: 'Government', field: 'Engineering', fees: '₹2-3 LPA', rating: 4.9, admissionProcess: 'JEE Advanced' },
      { name: 'Mumbai University', location: 'Mumbai', type: 'Government', field: 'Arts', fees: '₹10,000-50,000', rating: 4.3, admissionProcess: 'Merit Based' },
      { name: 'KEM Hospital', location: 'Mumbai', type: 'Government', field: 'Medical', fees: '₹1 LPA', rating: 4.6, admissionProcess: 'NEET UG' },
      { name: 'VJTI', location: 'Mumbai', type: 'Government', field: 'Engineering', fees: '₹1.2 LPA', rating: 4.5, admissionProcess: 'JEE Main/MHT CET' },
      
      // Bangalore colleges
      { name: 'IIT Bangalore', location: 'Bangalore', type: 'Government', field: 'Engineering', fees: '₹2-3 LPA', rating: 4.8, admissionProcess: 'JEE Advanced' },
      { name: 'Bangalore University', location: 'Bangalore', type: 'Government', field: 'Arts', fees: '₹15,000-40,000', rating: 4.2, admissionProcess: 'Merit Based' },
      { name: 'NIMHANS', location: 'Bangalore', type: 'Government', field: 'Medical', fees: '₹50,000', rating: 4.7, admissionProcess: 'NEET UG' },
      
      // Chennai colleges
      { name: 'IIT Madras', location: 'Chennai', type: 'Government', field: 'Engineering', fees: '₹2-3 LPA', rating: 4.8, admissionProcess: 'JEE Advanced' },
      { name: 'Madras University', location: 'Chennai', type: 'Government', field: 'Arts', fees: '₹8,000-25,000', rating: 4.1, admissionProcess: 'Merit Based' },
      { name: 'Stanley Medical College', location: 'Chennai', type: 'Government', field: 'Medical', fees: '₹30,000', rating: 4.4, admissionProcess: 'NEET UG' },
      
      // Hyderabad colleges
      { name: 'IIT Hyderabad', location: 'Hyderabad', type: 'Government', field: 'Engineering', fees: '₹2-3 LPA', rating: 4.7, admissionProcess: 'JEE Advanced' },
      { name: 'University of Hyderabad', location: 'Hyderabad', type: 'Government', field: 'Arts', fees: '₹12,000-30,000', rating: 4.3, admissionProcess: 'Entrance Test' },
      { name: 'Gandhi Medical College', location: 'Hyderabad', type: 'Government', field: 'Medical', fees: '₹25,000', rating: 4.3, admissionProcess: 'NEET UG' },
      
      // Pune colleges
      { name: 'Pune University', location: 'Pune', type: 'Government', field: 'Arts', fees: '₹10,000-35,000', rating: 4.2, admissionProcess: 'Merit Based' },
      { name: 'College of Engineering Pune', location: 'Pune', type: 'Government', field: 'Engineering', fees: '₹1.5 LPA', rating: 4.4, admissionProcess: 'JEE Main/MHT CET' },
      { name: 'BJ Medical College', location: 'Pune', type: 'Government', field: 'Medical', fees: '₹80,000', rating: 4.2, admissionProcess: 'NEET UG' },
    ];
  };

  const getLocationBasedColleges = (field: string): string[] => {
    const location = userData.location?.city || 'Delhi';
    const colleges = getAllColleges().filter(college => 
      college.location.toLowerCase() === location.toLowerCase() && 
      college.field === field
    );
    return colleges.length > 0 ? colleges.map(c => c.name) : ['Government Colleges Available'];
  };

  const searchCollegesByLocation = (location: string): College[] => {
    if (!location.trim()) return getAllColleges();
    
    return getAllColleges().filter(college =>
      college.location.toLowerCase().includes(location.toLowerCase()) ||
      college.name.toLowerCase().includes(location.toLowerCase())
    );
  };

  // AI-powered scholarship recommendations based on class
  const getScholarshipRecommendations = () => {
    const scholarships = [];

    if (userData.class === '10') {
      // Class 10 specific scholarships
      scholarships.push(
        {
          name: 'INSPIRE Awards - MANAK',
          provider: 'Department of Science & Technology, Govt. of India',
          amount: '₹10,000',
          eligibility: 'Top performing students in Class 10 board exams',
          application: 'Online application through official portal',
          deadline: 'October 31st annually',
          description: 'For students interested in Science and Innovation',
          category: 'Merit-based',
          match: calculateScholarshipMatch('INSPIRE', userData),
          benefits: ['One-time cash award', 'Certificate of excellence', 'Mentorship opportunities'],
          applicationProcess: 'School nomination + Online application',
          requiredDocuments: ['Class 10 marksheet', 'School certificate', 'Aadhar card']
        },
        {
          name: 'Kishore Vaigyanik Protsahan Yojana (KVPY)',
          provider: 'Indian Institute of Science (IISc)',
          amount: '₹5,000-7,000/month + Annual grant',
          eligibility: 'Students pursuing basic sciences',
          application: 'Online + Written exam + Interview',
          deadline: 'August-September annually',
          description: 'For students interested in research careers',
          category: 'Merit-based',
          match: calculateScholarshipMatch('KVPY', userData),
          benefits: ['Monthly fellowship', 'Annual contingency grant', 'Direct admission to IISc'],
          applicationProcess: 'Online aptitude test + Interview',
          requiredDocuments: ['Academic transcripts', 'Passport photo', 'Category certificate']
        },
        {
          name: 'Pre-Matric Scholarship',
          provider: 'State/Central Government',
          amount: '₹1,000-3,000/year',
          eligibility: 'SC/ST/OBC students',
          application: 'Through National Scholarship Portal',
          deadline: 'November 30th annually',
          description: 'Financial assistance for pre-matric education',
          category: 'Need-based',
          match: calculateScholarshipMatch('PreMatric', userData),
          benefits: ['Tuition fee support', 'Book allowance', 'Stationery allowance'],
          applicationProcess: 'Online application through NSP',
          requiredDocuments: ['Income certificate', 'Caste certificate', 'Bank details']
        },
        {
          name: 'NTSE (National Talent Search Examination)',
          provider: 'NCERT',
          amount: '₹1,250-2,000/month',
          eligibility: 'Top performers in Class 10',
          application: 'Two-stage examination process',
          deadline: 'November-December annually',
          description: 'Premier scholarship for talented students',
          category: 'Merit-based',
          match: calculateScholarshipMatch('NTSE', userData),
          benefits: ['Monthly scholarship till PhD', 'Book allowance', 'Recognition certificate'],
          applicationProcess: 'Stage 1 (State level) + Stage 2 (National level)',
          requiredDocuments: ['Class 10 certificate', 'Passport photo', 'Application form']
        }
      );
    } else if (userData.class === '12') {
      // Class 12 specific scholarships
      scholarships.push(
        {
          name: 'JEE Main Scholarship',
          provider: 'NTA & Various Institutions',
          amount: '₹50,000-2,00,000/year',
          eligibility: 'JEE Main qualified candidates',
          application: 'Through counseling process',
          deadline: 'During JEE counseling',
          description: 'Merit scholarships for engineering aspirants',
          category: 'Merit-based',
          match: calculateScholarshipMatch('JEE', userData),
          benefits: ['Tuition fee waiver', 'Hostel fee concession', 'Monthly stipend'],
          applicationProcess: 'JEE qualification + College counseling',
          requiredDocuments: ['JEE scorecard', 'Class 12 certificate', 'Income certificate']
        },
        {
          name: 'NEET Scholarship Programs',
          provider: 'Various Medical Colleges',
          amount: '₹1,00,000-5,00,000/year',
          eligibility: 'NEET qualified medical students',
          application: 'During medical counseling',
          deadline: 'During admission process',
          description: 'Financial support for medical education',
          category: 'Merit-based',
          match: calculateScholarshipMatch('NEET', userData),
          benefits: ['Full/partial fee waiver', 'Stipend', 'Book allowance'],
          applicationProcess: 'NEET qualification + Medical counseling',
          requiredDocuments: ['NEET scorecard', 'Academic certificates', 'Income proof']
        },
        {
          name: 'Post-Matric Scholarship',
          provider: 'State/Central Government',
          amount: '₹10,000-80,000/year',
          eligibility: 'SC/ST/OBC students in higher education',
          application: 'National Scholarship Portal',
          deadline: 'December 31st annually',
          description: 'Support for higher education',
          category: 'Need-based',
          match: calculateScholarshipMatch('PostMatric', userData),
          benefits: ['Tuition fee reimbursement', 'Maintenance allowance', 'Book grant'],
          applicationProcess: 'Online application through NSP',
          requiredDocuments: ['Income certificate', 'Caste certificate', 'Academic records']
        },
        {
          name: 'Merit-cum-Means Scholarship',
          provider: 'UGC',
          amount: '₹12,000-20,000/year',
          eligibility: 'Meritorious students from poor families',
          application: 'Through colleges/universities',
          deadline: 'September-October annually',
          description: 'Combined merit and need-based support',
          category: 'Merit + Need-based',
          match: calculateScholarshipMatch('MCM', userData),
          benefits: ['Annual scholarship', 'Academic support', 'Career guidance'],
          applicationProcess: 'College application + Merit verification',
          requiredDocuments: ['Academic transcripts', 'Income certificate', 'Bank details']
        },
        {
          name: 'Aditya Birla Scholarship',
          provider: 'Aditya Birla Group',
          amount: '₹1,75,000/year',
          eligibility: 'Top engineering/management students',
          application: 'Online application + Interview',
          deadline: 'May-June annually',
          description: 'Premium scholarship for top performers',
          category: 'Merit-based',
          match: calculateScholarshipMatch('Aditya', userData),
          benefits: ['Scholarship amount', 'Mentorship', 'Industry exposure'],
          applicationProcess: 'Online application + Selection process',
          requiredDocuments: ['Entrance exam scores', 'Academic records', 'Essays']
        }
      );
    }

    return scholarships.sort((a, b) => b.match - a.match);
  };

  const calculateScholarshipMatch = (scholarshipType: string, userData: UserData): number => {
    let score = 60; // Base score

    // Class-specific matching
    if (userData.class === '10') {
      if (scholarshipType === 'INSPIRE' && userData.quizResults?.interests.includes('Science')) score += 25;
      if (scholarshipType === 'KVPY' && userData.quizResults?.interests.includes('Science')) score += 30;
      if (scholarshipType === 'NTSE' && userData.quizResults?.strengths.includes('Analytical')) score += 20;
    } else if (userData.class === '12') {
      if (scholarshipType === 'JEE' && userData.quizResults?.interests.includes('Technology')) score += 25;
      if (scholarshipType === 'NEET' && userData.quizResults?.interests.includes('Science')) score += 25;
      if (scholarshipType === 'Aditya' && userData.quizResults?.strengths.includes('Leadership')) score += 20;
    }

    // Goal-based matching
    if (userData.goals?.specificCareers?.some(career => {
      if (scholarshipType === 'JEE') return career.toLowerCase().includes('engineer');
      if (scholarshipType === 'NEET') return career.toLowerCase().includes('doctor');
      return false;
    })) score += 15;

    // Interest-based matching
    const interests = userData.quizResults?.interests || [];
    if (interests.includes('Science') && ['INSPIRE', 'KVPY', 'NEET'].includes(scholarshipType)) score += 10;
    if (interests.includes('Technology') && ['JEE', 'KVPY'].includes(scholarshipType)) score += 10;

    return Math.min(score, 95);
  };

  const recommendations = userData.class === '10' ? getRecommendedStreams() : getRecommendedCareers();
  const scholarshipRecommendations = getScholarshipRecommendations();

  return (
    <div className="min-h-screen p-4 pt-20">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-8"
        >
          <h1 className="text-3xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent mb-2">
            Your AI-Powered Recommendations
          </h1>
          <p className="text-gray-600">
            Personalized suggestions based on your interests, strengths, and goals
          </p>

          {/* AI Summary */}
          <div className="mt-6 p-6 bg-gradient-to-r from-blue-50 to-purple-50 rounded-xl">
            <div className="flex items-center justify-center space-x-2 mb-4">
              <Brain className="w-6 h-6 text-purple-600" />
              <span className="font-semibold text-purple-800">AI Analysis Summary</span>
              <Sparkles className="w-5 h-5 text-purple-600" />
            </div>
            <div className="grid md:grid-cols-3 gap-4 text-sm">
              <div className="text-center">
                <div className="font-medium text-purple-800">Top Interest</div>
                <div className="text-purple-600">
                  {userData.quizResults?.interests[0] || 'Complete quiz to see'}
                </div>
              </div>
              <div className="text-center">
                <div className="font-medium text-purple-800">Key Strength</div>
                <div className="text-purple-600">
                  {userData.quizResults?.strengths[0] || 'Complete quiz to see'}
                </div>
              </div>
              <div className="text-center">
                <div className="font-medium text-purple-800">Primary Goal</div>
                <div className="text-purple-600">
                  {userData.goals?.primaryGoal || 'Set goals to see'}
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Category Tabs */}
        <div className="flex justify-center mb-8">
          <div className="flex bg-gray-100 rounded-lg p-1">
            <button
              onClick={() => setSelectedCategory('streams')}
              className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                selectedCategory === 'streams'
                  ? 'bg-white text-purple-600 shadow-sm'
                  : 'text-gray-600 hover:text-purple-600'
              }`}
            >
              {userData.class === '10' ? 'Stream Recommendations' : 'Career Paths'}
            </button>
            <button
              onClick={() => setSelectedCategory('scholarships')}
              className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                selectedCategory === 'scholarships'
                  ? 'bg-white text-purple-600 shadow-sm'
                  : 'text-gray-600 hover:text-purple-600'
              }`}
            >
              Scholarships
            </button>
            <button
              onClick={() => setSelectedCategory('colleges')}
              className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                selectedCategory === 'colleges'
                  ? 'bg-white text-purple-600 shadow-sm'
                  : 'text-gray-600 hover:text-purple-600'
              }`}
            >
              Nearby Colleges
            </button>
          </div>
        </div>

        {/* Recommendations */}
        {selectedCategory === 'streams' && (
          <div className="space-y-6">
            {recommendations.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <Card className="border-0 shadow-lg hover:shadow-xl transition-all duration-300">
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center space-x-3 mb-2">
                          <CardTitle className="text-xl">{item.name || item.title}</CardTitle>
                          <div className="flex items-center space-x-1">
                            <Star className="w-4 h-4 text-yellow-500 fill-current" />
                            <span className="text-sm font-medium text-purple-600">
                              {item.match}% Match
                            </span>
                          </div>
                        </div>
                        <CardDescription className="text-gray-600">
                          {item.description}
                        </CardDescription>
                      </div>
                    </div>
                  </CardHeader>

                  <CardContent>
                    <div className="space-y-4">
                      {/* AI Insights */}
                      {item.aiInsights && item.aiInsights.length > 0 && (
                        <div className="p-3 bg-blue-50 rounded-lg">
                          <div className="flex items-center space-x-2 mb-2">
                            <Lightbulb className="w-4 h-4 text-blue-600" />
                            <span className="text-sm font-medium text-blue-800">AI Insights</span>
                          </div>
                          <ul className="text-sm text-blue-700 space-y-1">
                            {item.aiInsights.map((insight: string, idx: number) => (
                              <li key={idx}>• {insight}</li>
                            ))}
                          </ul>
                        </div>
                      )}

                      {item.aiReason && (
                        <div className="p-3 bg-green-50 rounded-lg">
                          <div className="flex items-center space-x-2 mb-1">
                            <CheckCircle className="w-4 h-4 text-green-600" />
                            <span className="text-sm font-medium text-green-800">Why This Fits</span>
                          </div>
                          <p className="text-sm text-green-700">{item.aiReason}</p>
                        </div>
                      )}

                      {/* Subjects/Skills */}
                      <div>
                        <h4 className="font-medium mb-2">
                          {userData.class === '10' ? 'Subjects' : 'Key Skills'}
                        </h4>
                        <div className="flex flex-wrap gap-2">
                          {(item.subjects || item.skills || []).map((subject: string, idx: number) => (
                            <Badge key={idx} variant="secondary">
                              {subject}
                            </Badge>
                          ))}
                        </div>
                      </div>

                      {/* Career Opportunities */}
                      <div>
                        <h4 className="font-medium mb-2">Career Opportunities</h4>
                        <div className="flex flex-wrap gap-2">
                          {item.careers?.map((career: string, idx: number) => (
                            <Badge key={idx} className="bg-purple-100 text-purple-700">
                              {career}
                            </Badge>
                          ))}
                        </div>
                      </div>

                      {/* Stats */}
                      <div className="grid grid-cols-2 md:grid-cols-3 gap-4 p-4 bg-gray-50 rounded-lg">
                        {item.futureScope && (
                          <div className="text-center">
                            <DollarSign className="w-5 h-5 text-green-600 mx-auto mb-1" />
                            <div className="text-xs text-gray-500">Future Scope</div>
                            <div className="text-sm font-medium">{item.futureScope}</div>
                          </div>
                        )}
                        {item.salary && (
                          <div className="text-center">
                            <DollarSign className="w-5 h-5 text-green-600 mx-auto mb-1" />
                            <div className="text-xs text-gray-500">Salary Range</div>
                            <div className="text-sm font-medium">{item.salary}</div>
                          </div>
                        )}
                        {item.growth && (
                          <div className="text-center">
                            <TrendingUp className="w-5 h-5 text-blue-600 mx-auto mb-1" />
                            <div className="text-xs text-gray-500">Growth Rate</div>
                            <div className="text-sm font-medium">{item.growth}</div>
                          </div>
                        )}
                      </div>

                      {/* Top Colleges */}
                      <div>
                        <div className="flex items-center space-x-2 mb-2">
                          <Building2 className="w-4 h-4 text-purple-600" />
                          <h4 className="font-medium">Top Colleges Near You</h4>
                        </div>
                        <div className="flex flex-wrap gap-2">
                          {(item.topColleges || item.colleges || []).map((college: string, idx: number) => (
                            <Badge key={idx} variant="outline" className="border-purple-200">
                              {college}
                            </Badge>
                          ))}
                        </div>
                      </div>

                      {/* Entrance Exams */}
                      {item.entranceExams && (
                        <div>
                          <div className="flex items-center space-x-2 mb-2">
                            <Award className="w-4 h-4 text-orange-600" />
                            <h4 className="font-medium">Entrance Exams</h4>
                          </div>
                          <div className="flex flex-wrap gap-2">
                            {item.entranceExams.map((exam: string, idx: number) => (
                              <Badge key={idx} className="bg-orange-100 text-orange-700">
                                {exam}
                              </Badge>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        )}

        {/* Scholarships Tab */}
        {selectedCategory === 'scholarships' && (
          <div className="space-y-6">
            {/* Scholarship Header */}
            <Card className="border-0 shadow-lg bg-gradient-to-r from-yellow-50 to-orange-50">
              <CardHeader>
                <div className="flex items-center space-x-2">
                  <Award className="w-6 h-6 text-orange-600" />
                  <CardTitle className="text-xl">
                    Scholarships for Class {userData.class} Students
                  </CardTitle>
                </div>
                <CardDescription>
                  Personalized scholarship recommendations based on your profile and academic goals
                </CardDescription>
              </CardHeader>
            </Card>

            {/* Scholarship Recommendations */}
            {scholarshipRecommendations.map((scholarship, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <Card className="border-0 shadow-lg hover:shadow-xl transition-all duration-300">
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center space-x-3 mb-2">
                          <CardTitle className="text-xl">{scholarship.name}</CardTitle>
                          <div className="flex items-center space-x-1">
                            <Star className="w-4 h-4 text-yellow-500 fill-current" />
                            <span className="text-sm font-medium text-purple-600">
                              {scholarship.match}% Match
                            </span>
                          </div>
                          <Badge 
                            className={
                              scholarship.category === 'Merit-based' 
                                ? 'bg-blue-100 text-blue-800'
                                : scholarship.category === 'Need-based'
                                ? 'bg-green-100 text-green-800'
                                : 'bg-purple-100 text-purple-800'
                            }
                          >
                            {scholarship.category}
                          </Badge>
                        </div>
                        <CardDescription className="text-gray-600 mb-2">
                          {scholarship.description}
                        </CardDescription>
                        <p className="text-sm text-gray-500">Provided by: {scholarship.provider}</p>
                      </div>
                    </div>
                  </CardHeader>

                  <CardContent>
                    <div className="space-y-4">
                      {/* Key Details */}
                      <div className="grid md:grid-cols-3 gap-4 p-4 bg-gray-50 rounded-lg">
                        <div className="text-center">
                          <DollarSign className="w-5 h-5 text-green-600 mx-auto mb-1" />
                          <div className="text-xs text-gray-500">Amount</div>
                          <div className="text-sm font-medium">{scholarship.amount}</div>
                        </div>
                        <div className="text-center">
                          <Calendar className="w-5 h-5 text-blue-600 mx-auto mb-1" />
                          <div className="text-xs text-gray-500">Application Deadline</div>
                          <div className="text-sm font-medium">{scholarship.deadline}</div>
                        </div>
                        <div className="text-center">
                          <Clock className="w-5 h-5 text-orange-600 mx-auto mb-1" />
                          <div className="text-xs text-gray-500">Application Mode</div>
                          <div className="text-sm font-medium">{scholarship.application}</div>
                        </div>
                      </div>

                      {/* Eligibility */}
                      <div>
                        <h4 className="font-medium mb-2 flex items-center space-x-2">
                          <CheckCircle className="w-4 h-4 text-green-600" />
                          <span>Eligibility Criteria</span>
                        </h4>
                        <p className="text-sm text-gray-600 bg-green-50 p-3 rounded-lg">
                          {scholarship.eligibility}
                        </p>
                      </div>

                      {/* Benefits */}
                      <div>
                        <h4 className="font-medium mb-2">Benefits & Features</h4>
                        <div className="grid md:grid-cols-2 gap-2">
                          {scholarship.benefits.map((benefit, idx) => (
                            <div key={idx} className="flex items-center space-x-2 text-sm text-gray-600">
                              <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
                              <span>{benefit}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Application Process */}
                      <div>
                        <h4 className="font-medium mb-2 flex items-center space-x-2">
                          <BookOpen className="w-4 h-4 text-blue-600" />
                          <span>Application Process</span>
                        </h4>
                        <p className="text-sm text-gray-600 bg-blue-50 p-3 rounded-lg">
                          {scholarship.applicationProcess}
                        </p>
                      </div>

                      {/* Required Documents */}
                      <div>
                        <h4 className="font-medium mb-2">Required Documents</h4>
                        <div className="flex flex-wrap gap-2">
                          {scholarship.requiredDocuments.map((doc, idx) => (
                            <Badge key={idx} variant="outline" className="border-orange-200">
                              {doc}
                            </Badge>
                          ))}
                        </div>
                      </div>

                      {/* Action Button */}
                      <div className="pt-4">
                        <Button 
                          className="w-full bg-gradient-to-r from-orange-500 to-yellow-500 hover:from-orange-600 hover:to-yellow-600"
                          onClick={() => {
                            const url = careerData.getScholarshipLink(scholarship.name);
                            window.open(url, '_blank');
                          }}
                        >
                          <ArrowRight className="w-4 h-4 mr-2" />
                          Apply for {scholarship.name}
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}

            {/* Additional Information */}
            <Card className="border-0 shadow-lg bg-gradient-to-r from-blue-50 to-purple-50">
              <CardContent className="p-6">
                <div className="text-center">
                  <Lightbulb className="w-8 h-8 text-purple-600 mx-auto mb-4" />
                  <h3 className="font-semibold text-purple-800 mb-2">
                    Pro Tips for Scholarship Applications
                  </h3>
                  <div className="grid md:grid-cols-2 gap-4 text-sm text-purple-700">
                    <div>• Apply early - deadlines are often strict</div>
                    <div>• Keep all documents ready and verified</div>
                    <div>• Write compelling essays that showcase your passion</div>
                    <div>• Apply to multiple scholarships to increase chances</div>
                    <div>• Maintain excellent academic performance</div>
                    <div>• Get strong recommendation letters from teachers</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {/* Location-based Colleges Tab */}
        {selectedCategory === 'colleges' && (
          <div className="space-y-6">
            {/* Search Section */}
            <Card className="border-0 shadow-lg">
              <CardHeader>
                <div className="flex items-center space-x-2">
                  <Search className="w-5 h-5 text-blue-600" />
                  <CardTitle>Search Colleges by Location</CardTitle>
                </div>
                <CardDescription>
                  Find government colleges in any city across India
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex space-x-4">
                  <div className="flex-1">
                    <Input
                      placeholder="Enter city name (e.g., Delhi, Mumbai, Bangalore)"
                      value={searchLocation}
                      onChange={(e) => setSearchLocation(e.target.value)}
                      className="w-full"
                    />
                  </div>
                  <Button 
                    onClick={() => {}} 
                    className="bg-blue-600 hover:bg-blue-700"
                  >
                    <Search className="w-4 h-4 mr-2" />
                    Search
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Search Results */}
            <div className="grid gap-4">
              {searchCollegesByLocation(searchLocation).map((college, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: index * 0.05 }}
                >
                  <Card className="border-0 shadow-md hover:shadow-lg transition-shadow">
                    <CardContent className="p-6">
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <div className="flex items-center space-x-3 mb-2">
                            <h3 className="font-semibold text-lg">{college.name}</h3>
                            <Badge 
                              className={college.type === 'Government' ? 'bg-green-100 text-green-800' : 'bg-blue-100 text-blue-800'}
                            >
                              {college.type}
                            </Badge>
                            <div className="flex items-center space-x-1">
                              <Star className="w-4 h-4 text-yellow-500 fill-current" />
                              <span className="text-sm font-medium">{college.rating}</span>
                            </div>
                          </div>
                          
                          <div className="grid md:grid-cols-4 gap-4 text-sm">
                            <div>
                              <div className="flex items-center space-x-1 text-gray-500 mb-1">
                                <MapPin className="w-3 h-3" />
                                <span>Location</span>
                              </div>
                              <div className="font-medium">{college.location}</div>
                            </div>
                            
                            <div>
                              <div className="flex items-center space-x-1 text-gray-500 mb-1">
                                <BookOpen className="w-3 h-3" />
                                <span>Field</span>
                              </div>
                              <div className="font-medium">{college.field}</div>
                            </div>
                            
                            <div>
                              <div className="flex items-center space-x-1 text-gray-500 mb-1">
                                <DollarSign className="w-3 h-3" />
                                <span>Fees</span>
                              </div>
                              <div className="font-medium">{college.fees}</div>
                            </div>
                            
                            <div>
                              <div className="flex items-center space-x-1 text-gray-500 mb-1">
                                <Award className="w-3 h-3" />
                                <span>Admission</span>
                              </div>
                              <div className="font-medium">{college.admissionProcess}</div>
                            </div>
                          </div>
                        </div>
                        
                        <Button variant="outline" size="sm">
                          View Details
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>

            {searchLocation && searchCollegesByLocation(searchLocation).length === 0 && (
              <Card className="border-0 shadow-lg">
                <CardContent className="p-8 text-center">
                  <Building2 className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                  <h3 className="font-medium text-gray-600 mb-2">No colleges found</h3>
                  <p className="text-gray-500 text-sm">
                    Try searching for major cities like Delhi, Mumbai, Bangalore, Chennai, or Hyderabad
                  </p>
                </CardContent>
              </Card>
            )}
          </div>
        )}

        {/* Action Buttons */}
        <div className="mt-8 flex flex-wrap gap-4 justify-center">
          <Button
            onClick={onViewCareerPaths}
            className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700"
            size="lg"
          >
            Explore Detailed Career Paths
            <ArrowRight className="w-5 h-5 ml-2" />
          </Button>
          
          <Button variant="outline" size="lg">
            Schedule Counseling Session
            <Calendar className="w-5 h-5 ml-2" />
          </Button>
        </div>

        {/* AI Chatbot Toggle */}
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          className="fixed bottom-6 right-6 z-50"
        >
          <Button
            onClick={() => setShowChatbot(!showChatbot)}
            size="lg"
            className="rounded-full h-14 w-14 bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 shadow-lg"
          >
            <MessageCircle className="w-6 h-6" />
          </Button>
        </motion.div>

        {/* AI Chatbot Component */}
        {showChatbot && (
          <motion.div
            initial={{ opacity: 0, y: 100 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 100 }}
            className="fixed bottom-24 right-6 z-40"
          >
            <AIChatbot onClose={() => setShowChatbot(false)} userData={userData} />
          </motion.div>
        )}
      </div>
    </div>
  );
}