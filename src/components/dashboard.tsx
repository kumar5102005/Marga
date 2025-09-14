import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  BookOpen, Target, TrendingUp, Bell, User, Award, 
  ArrowRight, Calendar, CheckCircle, Clock, Star,
  BarChart3, Users, GraduationCap, Heart
} from 'lucide-react';
import { Button } from './ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';
import { UserData } from '../App';

interface DashboardProps {
  userData: UserData;
  onNavigate: (page: string) => void;
}

export function Dashboard({ userData, onNavigate }: DashboardProps) {
  const getWelcomeMessage = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good morning';
    if (hour < 17) return 'Good afternoon';
    return 'Good evening';
  };

  const getProfileCompletion = () => {
    let completed = 0;
    const total = 4;
    
    if (userData.quizResults) completed++;
    if (userData.goals) completed++;
    if (userData.savedCourses.length > 0) completed++;
    if (userData.savedColleges.length > 0) completed++;
    
    return Math.round((completed / total) * 100);
  };

  const getNextStep = () => {
    if (!userData.quizResults) {
      return {
        title: 'Take Aptitude Quiz',
        description: 'Discover your interests and strengths',
        action: () => onNavigate('quiz'),
        icon: BookOpen,
        color: 'from-blue-500 to-cyan-500'
      };
    }
    if (!userData.goals) {
      return {
        title: 'Set Your Goals',
        description: 'Define your career aspirations',
        action: () => onNavigate('goals'),
        icon: Target,
        color: 'from-green-500 to-emerald-500'
      };
    }
    if (userData.savedCourses.length === 0) {
      return {
        title: 'Explore Career Paths',
        description: 'Find careers that match your profile',
        action: () => onNavigate('career-paths'),
        icon: TrendingUp,
        color: 'from-purple-500 to-pink-500'
      };
    }
    return {
      title: 'Review Recommendations',
      description: 'Check your personalized career suggestions',
      action: () => onNavigate('recommendations'),
      icon: Star,
      color: 'from-orange-500 to-red-500'
    };
  };

  const profileCompletion = getProfileCompletion();
  const nextStep = getNextStep();
  const NextStepIcon = nextStep.icon;

  const quickActions = [
    {
      title: 'View Recommendations',
      description: 'See your personalized suggestions',
      icon: Star,
      action: () => onNavigate('recommendations'),
      color: 'from-yellow-500 to-orange-500'
    },
    {
      title: 'Career Paths',
      description: 'Explore different career options',
      icon: TrendingUp,
      action: () => onNavigate('career-paths'),
      color: 'from-purple-500 to-pink-500'
    },
    {
      title: 'My Profile',
      description: 'Manage your information',
      icon: User,
      action: () => onNavigate('profile'),
      color: 'from-blue-500 to-cyan-500'
    },
    {
      title: 'Getting Started',
      description: 'Complete setup guide',
      icon: BookOpen,
      action: () => onNavigate('getting-started'),
      color: 'from-green-500 to-emerald-500'
    }
  ];

  const recentActivities = [
    {
      title: userData.quizResults ? 'Completed Aptitude Quiz' : 'Aptitude Quiz Pending',
      time: userData.quizResults ? '2 days ago' : 'Not completed',
      completed: !!userData.quizResults
    },
    {
      title: userData.goals ? 'Set Career Goals' : 'Career Goals Pending',
      time: userData.goals ? '2 days ago' : 'Not completed',
      completed: !!userData.goals
    },
    {
      title: userData.savedCourses.length > 0 ? 'Saved Career Paths' : 'No Saved Careers',
      time: userData.savedCourses.length > 0 ? '1 day ago' : 'None saved',
      completed: userData.savedCourses.length > 0
    }
  ];

  return (
    <div className="min-h-screen p-4 pt-20">
      <div className="max-w-7xl mx-auto">
        {/* Welcome Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-8"
        >
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h1 className="text-3xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                {getWelcomeMessage()}, {userData.name.split(' ')[0]}!
              </h1>
              <p className="text-gray-600 mt-2">
                Welcome to your career planning dashboard
              </p>
            </div>
            
            <div className="mt-4 sm:mt-0 flex items-center space-x-3">
              <Badge className="bg-purple-100 text-purple-700">
                Class {userData.class}
              </Badge>
              <div className="text-right">
                <p className="text-sm text-gray-500">Profile Completion</p>
                <p className="font-semibold text-purple-600">{profileCompletion}%</p>
              </div>
            </div>
          </div>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Left Column - Progress & Next Step */}
          <div className="lg:col-span-2 space-y-6">
            {/* Next Step Card */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              <Card className={`border-0 shadow-xl bg-gradient-to-r ${nextStep.color} text-white`}>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div className="flex-1">
                      <div className="flex items-center space-x-3 mb-3">
                        <NextStepIcon className="w-8 h-8" />
                        <div>
                          <h3 className="text-xl font-bold">{nextStep.title}</h3>
                          <p className="text-white/80">{nextStep.description}</p>
                        </div>
                      </div>
                      {profileCompletion < 75 && (
                        <div className="mt-4 p-3 bg-white/20 rounded-lg">
                          <p className="text-sm text-white/90 mb-2">
                            Complete your setup to unlock all features
                          </p>
                          <Button 
                            onClick={() => onNavigate('getting-started')}
                            variant="outline" 
                            className="border-white/40 text-white hover:bg-white/10"
                            size="sm"
                          >
                            View Guide
                          </Button>
                        </div>
                      )}
                    </div>
                    <Button 
                      onClick={nextStep.action}
                      className="bg-white/20 hover:bg-white/30 border-white/20"
                      size="lg"
                    >
                      Continue
                      <ArrowRight className="w-4 h-4 ml-2" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            {/* Profile Progress */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <Card className="border-0 shadow-lg bg-white/80 backdrop-blur-sm">
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <BarChart3 className="w-5 h-5 text-blue-600" />
                    <span>Your Progress</span>
                  </CardTitle>
                  <CardDescription>
                    Complete your profile to get better recommendations
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div>
                      <div className="flex justify-between items-center mb-2">
                        <span className="text-sm font-medium">Overall Completion</span>
                        <span className="text-sm text-gray-600">{profileCompletion}%</span>
                      </div>
                      <Progress value={profileCompletion} className="h-3" />
                    </div>
                    
                    <div className="grid grid-cols-2 gap-4 mt-6">
                      <div className="text-center p-3 bg-blue-50 rounded-lg">
                        <BookOpen className="w-6 h-6 text-blue-600 mx-auto mb-2" />
                        <p className="text-sm font-medium">Quiz</p>
                        <p className="text-xs text-gray-600">
                          {userData.quizResults ? 'Completed' : 'Pending'}
                        </p>
                      </div>
                      <div className="text-center p-3 bg-green-50 rounded-lg">
                        <Target className="w-6 h-6 text-green-600 mx-auto mb-2" />
                        <p className="text-sm font-medium">Goals</p>
                        <p className="text-xs text-gray-600">
                          {userData.goals ? 'Set' : 'Not set'}
                        </p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            {/* Quick Actions */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              <Card className="border-0 shadow-lg bg-white/80 backdrop-blur-sm">
                <CardHeader>
                  <CardTitle>Quick Actions</CardTitle>
                  <CardDescription>
                    Jump to different sections of your career planning
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-2 gap-4">
                    {quickActions.map((action, index) => {
                      const Icon = action.icon;
                      return (
                        <motion.button
                          key={index}
                          onClick={action.action}
                          className="p-4 text-left rounded-lg border border-gray-200 hover:border-purple-300 hover:bg-purple-50 transition-all group"
                          whileHover={{ scale: 1.02 }}
                          whileTap={{ scale: 0.98 }}
                        >
                          <div className={`w-10 h-10 rounded-lg bg-gradient-to-r ${action.color} flex items-center justify-center mb-3 group-hover:scale-110 transition-transform`}>
                            <Icon className="w-5 h-5 text-white" />
                          </div>
                          <h4 className="font-medium text-sm">{action.title}</h4>
                          <p className="text-xs text-gray-600 mt-1">{action.description}</p>
                        </motion.button>
                      );
                    })}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </div>

          {/* Right Column - Recent Activity & Stats */}
          <div className="space-y-6">
            {/* Recent Activity */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              <Card className="border-0 shadow-lg bg-white/80 backdrop-blur-sm">
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <Clock className="w-5 h-5 text-purple-600" />
                    <span>Recent Activity</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {recentActivities.map((activity, index) => (
                      <div key={index} className="flex items-center space-x-3">
                        <div className={`w-2 h-2 rounded-full ${
                          activity.completed ? 'bg-green-500' : 'bg-gray-300'
                        }`}></div>
                        <div className="flex-1">
                          <p className="text-sm font-medium">{activity.title}</p>
                          <p className="text-xs text-gray-500">{activity.time}</p>
                        </div>
                        {activity.completed && (
                          <CheckCircle className="w-4 h-4 text-green-500" />
                        )}
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            {/* Stats Overview */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
            >
              <Card className="border-0 shadow-lg bg-white/80 backdrop-blur-sm">
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <Award className="w-5 h-5 text-yellow-600" />
                    <span>Your Stats</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-2">
                        <Heart className="w-4 h-4 text-red-500" />
                        <span className="text-sm">Saved Careers</span>
                      </div>
                      <span className="font-semibold">{userData.savedCourses.length}</span>
                    </div>
                    
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-2">
                        <GraduationCap className="w-4 h-4 text-blue-500" />
                        <span className="text-sm">Saved Colleges</span>
                      </div>
                      <span className="font-semibold">{userData.savedColleges.length}</span>
                    </div>
                    
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-2">
                        <Users className="w-4 h-4 text-green-500" />
                        <span className="text-sm">Profile Completion</span>
                      </div>
                      <span className="font-semibold">{profileCompletion}%</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            {/* Motivational Quote */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.6 }}
            >
              <Card className="border-0 shadow-lg bg-gradient-to-br from-indigo-500 to-purple-600 text-white">
                <CardContent className="p-6 text-center">
                  <h3 className="font-semibold mb-2">💡 Daily Inspiration</h3>
                  <p className="text-sm text-white/90 italic">
                    "The future belongs to those who believe in the beauty of their dreams."
                  </p>
                  <p className="text-xs text-white/70 mt-2">- Eleanor Roosevelt</p>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}