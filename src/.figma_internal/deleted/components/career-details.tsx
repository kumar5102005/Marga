import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
  ArrowLeft, BookOpen, MapPin, Calendar, DollarSign, TrendingUp, 
  Users, Award, ExternalLink, Heart, Share, Star, Clock,
  CheckCircle, AlertCircle, Info
} from 'lucide-react';
import { Button } from './ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Progress } from './ui/progress';
import { Career, UserData } from '../App';
import { simpleAPI, careerData } from '../utils/simple-api';
import { toast } from 'sonner@2.0.3';
import { useAuth } from './simple-auth-provider';

interface CareerDetailsProps {
  career: Career;
  userData: UserData;
  onBack: () => void;
  onUpdateUser: (updates: Partial<UserData>) => void;
}

export function CareerDetails({ career, userData, onBack, onUpdateUser }: CareerDetailsProps) {
  const { user } = useAuth();
  const [isSaved, setIsSaved] = useState(userData.savedCourses.includes(career.id));
  const [saving, setSaving] = useState(false);

  const handleSaveCareer = async () => {
    if (!user) {
      toast.error('Please log in to save careers');
      return;
    }

    try {
      setSaving(true);
      const result = await simpleAPI.saveCourse(user.id, career.id);
      
      if (result.success) {
        setIsSaved(result.saved);
        onUpdateUser({ savedCourses: result.savedCourses });
        toast.success(result.saved ? 'Career saved!' : 'Career removed from saved list');
      }
    } catch (error: any) {
      toast.error(error.message || 'Failed to save career');
    } finally {
      setSaving(false);
    }
  };

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: `${career.title} - MARGA Career Guide`,
        text: career.description,
        url: window.location.href,
      });
    } else {
      navigator.clipboard.writeText(window.location.href);
      toast.success('Link copied to clipboard!');
    }
  };

  const roadmapSteps = [
    {
      phase: 'Preparation Phase',
      duration: '6-12 months',
      steps: [
        'Complete Class 12 with required subjects',
        'Prepare for entrance exams',
        'Build portfolio/projects (if applicable)',
        'Research colleges and courses'
      ]
    },
    {
      phase: 'Education Phase',
      duration: '3-5 years',
      steps: [
        'Complete bachelor\'s degree',
        'Gain practical experience through internships',
        'Develop specialized skills',
        'Build professional network'
      ]
    },
    {
      phase: 'Career Launch',
      duration: '1-2 years',
      steps: [
        'Secure entry-level position',
        'Learn industry best practices',
        'Seek mentorship opportunities',
        'Pursue relevant certifications'
      ]
    },
    {
      phase: 'Growth Phase',
      duration: '3-5 years',
      steps: [
        'Take on leadership responsibilities',
        'Specialize in niche areas',
        'Consider advanced degrees',
        'Explore entrepreneurship opportunities'
      ]
    }
  ];

  const colleges = [
    {
      name: 'Indian Institute of Technology Delhi',
      location: 'New Delhi',
      type: 'Government',
      ranking: '#1',
      fees: '₹2.5L/year',
      placements: '95%',
      cutoff: 'JEE Advanced Rank 500',
      highlights: ['Top faculty', 'Research opportunities', 'Industry connections'],
      website: 'https://home.iitd.ac.in/'
    },
    {
      name: 'National Institute of Technology Trichy',
      location: 'Tamil Nadu',
      type: 'Government',
      ranking: '#8',
      fees: '₹1.8L/year',
      placements: '92%',
      cutoff: 'JEE Main Rank 2000',
      highlights: ['Strong alumni network', 'Good infrastructure', 'Industry partnerships'],
      website: 'https://www.nitt.edu/'
    },
    {
      name: 'BITS Pilani',
      location: 'Rajasthan',
      type: 'Private',
      ranking: '#15',
      fees: '₹4.5L/year',
      placements: '88%',
      cutoff: 'BITSAT Score 350+',
      highlights: ['Flexible curriculum', 'Industry exposure', 'Innovation focus'],
      website: 'https://www.bits-pilani.ac.in/'
    }
  ];

  const scholarships = [
    {
      name: 'Merit-cum-Means Scholarship',
      amount: '₹12,000/year',
      eligibility: 'Family income < ₹6 LPA',
      deadline: 'October 31, 2024',
      provider: 'Government of India'
    },
    {
      name: 'INSPIRE Scholarship',
      amount: '₹80,000/year',
      eligibility: 'Top 1% in Class 12',
      deadline: 'July 31, 2024',
      provider: 'DST, Government of India'
    },
    {
      name: 'Kishore Vaigyanik Protsahan Yojana',
      amount: '₹7,000/month',
      eligibility: 'KVPY qualification',
      deadline: 'August 15, 2024',
      provider: 'Indian Institute of Science'
    }
  ];

  return (
    <div className="min-h-screen p-4 pt-20">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <Button variant="outline" onClick={onBack} className="flex items-center space-x-2">
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Career Paths</span>
          </Button>
          
          <div className="flex items-center space-x-3">
            <Button variant="outline" size="sm" onClick={handleShare}>
              <Share className="w-4 h-4 mr-2" />
              Share
            </Button>
            <Button 
              variant={isSaved ? "default" : "outline"} 
              size="sm"
              onClick={handleSaveCareer}
              disabled={saving}
            >
              <Heart className={`w-4 h-4 mr-2 ${isSaved ? 'fill-current' : ''}`} />
              {saving ? 'Saving...' : (isSaved ? 'Saved' : 'Save')}
            </Button>
          </div>
        </div>

        {/* Career Overview */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <Card className="border-0 shadow-xl bg-gradient-to-r from-purple-600 to-pink-600 text-white mb-8">
            <CardContent className="p-8">
              <div className="grid lg:grid-cols-2 gap-8 items-center">
                <div>
                  <h1 className="text-4xl font-bold mb-4">{career.title}</h1>
                  <p className="text-purple-100 text-lg mb-6">{career.description}</p>
                  
                  <div className="grid grid-cols-2 gap-4">
                    <div className="bg-white/20 rounded-lg p-4">
                      <div className="flex items-center space-x-2 mb-2">
                        <DollarSign className="w-5 h-5" />
                        <span className="font-medium">Average Salary</span>
                      </div>
                      <p className="text-2xl font-bold">{career.averageSalary}</p>
                    </div>
                    <div className="bg-white/20 rounded-lg p-4">
                      <div className="flex items-center space-x-2 mb-2">
                        <TrendingUp className="w-5 h-5" />
                        <span className="font-medium">Growth Rate</span>
                      </div>
                      <p className="text-2xl font-bold">{career.growthRate}</p>
                    </div>
                  </div>
                </div>
                
                <div className="bg-white/10 rounded-xl p-6">
                  <h3 className="font-semibold mb-4">Required Qualifications</h3>
                  <div className="space-y-3">
                    <div>
                      <p className="text-sm opacity-80 mb-1">Subject Streams:</p>
                      <div className="flex flex-wrap gap-2">
                        {career.requiredStreams.map((stream, idx) => (
                          <Badge key={idx} variant="secondary" className="bg-white/20 text-white">
                            {stream}
                          </Badge>
                        ))}
                      </div>
                    </div>
                    <div>
                      <p className="text-sm opacity-80 mb-1">Entrance Exams:</p>
                      <div className="flex flex-wrap gap-2">
                        {career.entranceExams.map((exam, idx) => (
                          <Badge key={idx} variant="outline" className="border-white/40 text-white">
                            {exam}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Detailed Information Tabs */}
        <Tabs defaultValue="roadmap" className="space-y-6">
          <TabsList className="grid grid-cols-4 w-full max-w-2xl mx-auto">
            <TabsTrigger value="roadmap">Career Roadmap</TabsTrigger>
            <TabsTrigger value="colleges">Top Colleges</TabsTrigger>
            <TabsTrigger value="exams">Entrance Exams</TabsTrigger>
            <TabsTrigger value="scholarships">Scholarships</TabsTrigger>
          </TabsList>

          <TabsContent value="roadmap" className="space-y-6">
            <Card className="border-0 shadow-lg bg-white/80 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Award className="w-5 h-5 text-purple-600" />
                  <span>Career Development Roadmap</span>
                </CardTitle>
                <CardDescription>
                  Step-by-step guidance to achieve your career goals
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-8">
                  {roadmapSteps.map((phase, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.1 }}
                      className="relative"
                    >
                      <div className="flex items-center space-x-4 mb-4">
                        <div className="w-8 h-8 bg-purple-600 text-white rounded-full flex items-center justify-center font-bold text-sm">
                          {index + 1}
                        </div>
                        <div>
                          <h3 className="font-semibold text-lg">{phase.phase}</h3>
                          <p className="text-sm text-gray-600">{phase.duration}</p>
                        </div>
                      </div>
                      
                      <div className="ml-12 grid md:grid-cols-2 gap-3">
                        {phase.steps.map((step, stepIndex) => (
                          <div key={stepIndex} className="flex items-center space-x-2 p-3 bg-gray-50 rounded-lg">
                            <CheckCircle className="w-4 h-4 text-green-500 flex-shrink-0" />
                            <span className="text-sm">{step}</span>
                          </div>
                        ))}
                      </div>
                      
                      {index < roadmapSteps.length - 1 && (
                        <div className="absolute left-4 top-16 w-px h-12 bg-gray-300"></div>
                      )}
                    </motion.div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="colleges" className="space-y-6">
            <div className="grid gap-6">
              {colleges.map((college, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <Card className="border-0 shadow-lg hover:shadow-xl transition-shadow bg-white/80 backdrop-blur-sm">
                    <CardContent className="p-6">
                      <div className="grid lg:grid-cols-3 gap-6">
                        <div className="lg:col-span-2">
                          <div className="flex items-start justify-between mb-4">
                            <div>
                              <h3 className="text-xl font-semibold">{college.name}</h3>
                              <div className="flex items-center space-x-4 mt-2 text-sm text-gray-600">
                                <div className="flex items-center space-x-1">
                                  <MapPin className="w-4 h-4" />
                                  <span>{college.location}</span>
                                </div>
                                <Badge variant={college.type === 'Government' ? 'default' : 'secondary'}>
                                  {college.type}
                                </Badge>
                                <Badge variant="outline">Rank {college.ranking}</Badge>
                              </div>
                            </div>
                          </div>
                          
                          <div className="grid grid-cols-3 gap-4 mb-4">
                            <div>
                              <p className="text-sm text-gray-600">Annual Fees</p>
                              <p className="font-semibold">{college.fees}</p>
                            </div>
                            <div>
                              <p className="text-sm text-gray-600">Placements</p>
                              <p className="font-semibold text-green-600">{college.placements}</p>
                            </div>
                            <div>
                              <p className="text-sm text-gray-600">Cutoff</p>
                              <p className="font-semibold text-blue-600">{college.cutoff}</p>
                            </div>
                          </div>
                          
                          <div>
                            <p className="text-sm text-gray-600 mb-2">Key Highlights:</p>
                            <div className="flex flex-wrap gap-2">
                              {college.highlights.map((highlight, idx) => (
                                <Badge key={idx} variant="outline" className="text-xs">
                                  {highlight}
                                </Badge>
                              ))}
                            </div>
                          </div>
                        </div>
                        
                        <div className="flex flex-col space-y-3">
                          <Button 
                            className="w-full"
                            onClick={() => {
                              if (college.website) {
                                window.open(college.website, '_blank');
                              }
                            }}
                          >
                            <ExternalLink className="w-4 h-4 mr-2" />
                            Visit Website
                          </Button>
                          <Button 
                            variant="outline" 
                            className="w-full"
                            onClick={async () => {
                              if (!user) {
                                toast.error('Please log in to save colleges');
                                return;
                              }
                              try {
                                const result = await simpleAPI.saveCollege(user.id, college.name);
                                toast.success(result.saved ? `${college.name} saved!` : `${college.name} removed from saved list`);
                                onUpdateUser({ savedColleges: result.savedColleges });
                              } catch (error: any) {
                                toast.error('Failed to save college');
                              }
                            }}
                          >
                            <Heart className="w-4 h-4 mr-2" />
                            Save College
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="exams" className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              {career.entranceExams.map((exam, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <Card className="border-0 shadow-lg bg-white/80 backdrop-blur-sm">
                    <CardHeader>
                      <CardTitle className="text-lg">{exam}</CardTitle>
                      <CardDescription>National level entrance examination</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="grid grid-cols-2 gap-4 text-sm">
                        <div>
                          <p className="text-gray-600">Mode</p>
                          <p className="font-medium">Online</p>
                        </div>
                        <div>
                          <p className="text-gray-600">Duration</p>
                          <p className="font-medium">3 hours</p>
                        </div>
                        <div>
                          <p className="text-gray-600">Frequency</p>
                          <p className="font-medium">Once a year</p>
                        </div>
                        <div>
                          <p className="text-gray-600">Difficulty</p>
                          <p className="font-medium">High</p>
                        </div>
                      </div>
                      
                      <div className="pt-4 border-t">
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-sm text-gray-600">Preparation Progress</span>
                          <span className="text-sm font-medium">0%</span>
                        </div>
                        <Progress value={0} className="h-2" />
                        <p className="text-xs text-gray-500 mt-1">Start preparing to track your progress</p>
                      </div>
                      
                      <Button 
                        variant="outline" 
                        className="w-full"
                        onClick={() => {
                          const examDetails = careerData.getExamDetails(exam);
                          if (examDetails?.website) {
                            window.open(examDetails.website, '_blank');
                          } else {
                            toast.info('Exam preparation resources will be available soon!');
                          }
                        }}
                      >
                        <BookOpen className="w-4 h-4 mr-2" />
                        Start Preparation
                      </Button>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="scholarships" className="space-y-6">
            <div className="space-y-4">
              {scholarships.map((scholarship, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <Card className="border-0 shadow-lg bg-white/80 backdrop-blur-sm">
                    <CardContent className="p-6">
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <h3 className="text-lg font-semibold mb-2">{scholarship.name}</h3>
                          <div className="grid md:grid-cols-3 gap-4 text-sm">
                            <div>
                              <p className="text-gray-600">Amount</p>
                              <p className="font-semibold text-green-600">{scholarship.amount}</p>
                            </div>
                            <div>
                              <p className="text-gray-600">Eligibility</p>
                              <p className="font-medium">{scholarship.eligibility}</p>
                            </div>
                            <div>
                              <p className="text-gray-600">Provider</p>
                              <p className="font-medium">{scholarship.provider}</p>
                            </div>
                          </div>
                        </div>
                        <div className="text-right ml-4">
                          <div className="flex items-center space-x-2 mb-2">
                            <AlertCircle className="w-4 h-4 text-orange-500" />
                            <span className="text-sm text-gray-600">Deadline</span>
                          </div>
                          <p className="font-semibold text-orange-600">{scholarship.deadline}</p>
                          <Button 
                            size="sm" 
                            className="mt-3"
                            onClick={() => {
                              const link = careerData.getScholarshipLink(scholarship.name);
                              window.open(link, '_blank');
                            }}
                          >
                            Apply Now
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}