import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  User, Edit, Save, X, Target, Brain, Heart, BookOpen, 
  Award, TrendingUp, Calendar, Mail, GraduationCap
} from 'lucide-react';
import { Button } from './ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import { Progress } from './ui/progress';
import { UserData } from '../App';

interface ProfileProps {
  userData: UserData;
  onUpdateUser: (updates: Partial<UserData>) => void;
}

export function Profile({ userData, onUpdateUser }: ProfileProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [editData, setEditData] = useState({
    name: userData.name,
    email: userData.email
  });

  const handleSave = () => {
    onUpdateUser(editData);
    setIsEditing(false);
  };

  const handleCancel = () => {
    setEditData({
      name: userData.name,
      email: userData.email
    });
    setIsEditing(false);
  };

  const getProfileCompletion = () => {
    let completed = 0;
    const total = 5;
    
    if (userData.name) completed++;
    if (userData.email) completed++;
    if (userData.quizResults) completed++;
    if (userData.goals) completed++;
    if (userData.savedCourses.length > 0) completed++;
    
    return Math.round((completed / total) * 100);
  };

  const getTopInterests = () => {
    if (!userData.quizResults) return [];
    return userData.quizResults.interests.slice(0, 3);
  };

  const getTopStrengths = () => {
    if (!userData.quizResults) return [];
    return userData.quizResults.strengths.slice(0, 3);
  };

  const getPrimaryGoal = () => {
    if (!userData.goals) return 'Not set';
    return userData.goals.primaryGoal.replace('_', ' ').replace(/\b\w/g, l => l.toUpperCase());
  };

  const profileCompletion = getProfileCompletion();

  return (
    <div className="min-h-screen p-4 pt-20">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent mb-2">
            Your Profile
          </h1>
          <p className="text-gray-600">
            Track your progress and manage your career planning journey
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Left Column - Basic Info & Progress */}
          <div className="space-y-6">
            {/* Profile Card */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <Card className="border-0 shadow-xl bg-white/80 backdrop-blur-sm">
                <CardHeader className="text-center">
                  <div className="w-24 h-24 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-white text-2xl font-bold">
                      {userData.name.split(' ').map(n => n[0]).join('')}
                    </span>
                  </div>
                  <div className="flex items-center justify-center space-x-2">
                    {isEditing ? (
                      <div className="space-y-3 w-full">
                        <div>
                          <Label htmlFor="name">Name</Label>
                          <Input
                            id="name"
                            value={editData.name}
                            onChange={(e) => setEditData({ ...editData, name: e.target.value })}
                          />
                        </div>
                        <div>
                          <Label htmlFor="email">Email</Label>
                          <Input
                            id="email"
                            type="email"
                            value={editData.email}
                            onChange={(e) => setEditData({ ...editData, email: e.target.value })}
                          />
                        </div>
                        <div className="flex space-x-2">
                          <Button size="sm" onClick={handleSave}>
                            <Save className="w-4 h-4 mr-1" />
                            Save
                          </Button>
                          <Button size="sm" variant="outline" onClick={handleCancel}>
                            <X className="w-4 h-4 mr-1" />
                            Cancel
                          </Button>
                        </div>
                      </div>
                    ) : (
                      <>
                        <div className="text-center">
                          <CardTitle className="text-xl">{userData.name}</CardTitle>
                          <CardDescription className="flex items-center justify-center space-x-2 mt-1">
                            <Mail className="w-4 h-4" />
                            <span>{userData.email}</span>
                          </CardDescription>
                          <Badge className="mt-2">Class {userData.class}</Badge>
                        </div>
                        <Button size="sm" variant="outline" onClick={() => setIsEditing(true)}>
                          <Edit className="w-4 h-4" />
                        </Button>
                      </>
                    )}
                  </div>
                </CardHeader>
              </Card>
            </motion.div>

            {/* Profile Completion */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              <Card className="border-0 shadow-lg bg-white/80 backdrop-blur-sm">
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <TrendingUp className="w-5 h-5 text-green-600" />
                    <span>Profile Completion</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div>
                      <div className="flex justify-between items-center mb-2">
                        <span className="text-sm text-gray-600">Overall Progress</span>
                        <span className="text-sm font-medium">{profileCompletion}%</span>
                      </div>
                      <Progress value={profileCompletion} className="h-3" />
                    </div>
                    
                    <div className="space-y-2 text-sm">
                      <div className="flex items-center justify-between">
                        <span className="flex items-center space-x-2">
                          <User className="w-4 h-4" />
                          <span>Basic Info</span>
                        </span>
                        <span className="text-green-600">✓</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="flex items-center space-x-2">
                          <Brain className="w-4 h-4" />
                          <span>Aptitude Quiz</span>
                        </span>
                        <span className={userData.quizResults ? "text-green-600" : "text-gray-400"}>
                          {userData.quizResults ? "✓" : "○"}
                        </span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="flex items-center space-x-2">
                          <Target className="w-4 h-4" />
                          <span>Goals Set</span>
                        </span>
                        <span className={userData.goals ? "text-green-600" : "text-gray-400"}>
                          {userData.goals ? "✓" : "○"}
                        </span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="flex items-center space-x-2">
                          <Heart className="w-4 h-4" />
                          <span>Saved Careers</span>
                        </span>
                        <span className={userData.savedCourses.length > 0 ? "text-green-600" : "text-gray-400"}>
                          {userData.savedCourses.length > 0 ? "✓" : "○"}
                        </span>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </div>

          {/* Right Column - Detailed Information */}
          <div className="lg:col-span-2 space-y-6">
            {/* Aptitude Results */}
            {userData.quizResults && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
              >
                <Card className="border-0 shadow-lg bg-white/80 backdrop-blur-sm">
                  <CardHeader>
                    <CardTitle className="flex items-center space-x-2">
                      <Brain className="w-5 h-5 text-purple-600" />
                      <span>Aptitude Assessment Results</span>
                    </CardTitle>
                    <CardDescription>
                      Your personality insights and career alignment
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="grid md:grid-cols-2 gap-6">
                      <div>
                        <h4 className="font-medium mb-3 text-purple-600">Top Interests</h4>
                        <div className="space-y-2">
                          {getTopInterests().map((interest, index) => (
                            <div key={index} className="flex items-center space-x-3">
                              <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
                              <span className="capitalize text-sm">{interest}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                      <div>
                        <h4 className="font-medium mb-3 text-blue-600">Key Strengths</h4>
                        <div className="space-y-2">
                          {getTopStrengths().map((strength, index) => (
                            <div key={index} className="flex items-center space-x-3">
                              <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                              <span className="capitalize text-sm">{strength}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            )}

            {/* Goals & Preferences */}
            {userData.goals && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
              >
                <Card className="border-0 shadow-lg bg-white/80 backdrop-blur-sm">
                  <CardHeader>
                    <CardTitle className="flex items-center space-x-2">
                      <Target className="w-5 h-5 text-green-600" />
                      <span>Career Goals & Preferences</span>
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-6">
                      <div>
                        <h4 className="font-medium mb-2 text-green-600">Primary Goal</h4>
                        <p className="text-lg font-semibold">{getPrimaryGoal()}</p>
                      </div>
                      
                      <div>
                        <h4 className="font-medium mb-3 text-blue-600">Career Interests</h4>
                        <div className="flex flex-wrap gap-2">
                          {userData.goals.specificCareers.map((career, index) => (
                            <Badge key={index} variant="outline" className="bg-blue-50 text-blue-700">
                              {career}
                            </Badge>
                          ))}
                        </div>
                      </div>
                      
                      <div>
                        <h4 className="font-medium mb-3 text-purple-600">Study Preferences</h4>
                        <div className="flex flex-wrap gap-2">
                          {userData.goals.studyPreferences.map((pref, index) => (
                            <Badge key={index} variant="outline" className="bg-purple-50 text-purple-700">
                              {pref}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            )}

            {/* Saved Careers & Courses */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              <Card className="border-0 shadow-lg bg-white/80 backdrop-blur-sm">
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <Heart className="w-5 h-5 text-red-500" />
                    <span>Saved Items</span>
                  </CardTitle>
                  <CardDescription>
                    Careers and courses you've bookmarked for later
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  {userData.savedCourses.length > 0 ? (
                    <div className="space-y-3">
                      {userData.savedCourses.map((courseId, index) => (
                        <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                          <div className="flex items-center space-x-3">
                            <BookOpen className="w-5 h-5 text-gray-500" />
                            <span className="font-medium capitalize">
                              {courseId.replace('-', ' ')}
                            </span>
                          </div>
                          <Badge variant="secondary">Saved</Badge>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="text-center py-8 text-gray-500">
                      <Heart className="w-12 h-12 mx-auto mb-3 opacity-30" />
                      <p>No saved items yet</p>
                      <p className="text-sm">Explore career paths to save your favorites</p>
                    </div>
                  )}
                </CardContent>
              </Card>
            </motion.div>

            {/* Achievement Badges */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
            >
              <Card className="border-0 shadow-lg bg-white/80 backdrop-blur-sm">
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <Award className="w-5 h-5 text-yellow-600" />
                    <span>Achievements</span>
                  </CardTitle>
                  <CardDescription>
                    Milestones in your career planning journey
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    <div className={`text-center p-4 rounded-lg border-2 ${
                      userData.quizResults ? 'border-green-500 bg-green-50' : 'border-gray-200 bg-gray-50'
                    }`}>
                      <Brain className={`w-8 h-8 mx-auto mb-2 ${
                        userData.quizResults ? 'text-green-600' : 'text-gray-400'
                      }`} />
                      <p className="text-xs font-medium">Quiz Master</p>
                    </div>
                    <div className={`text-center p-4 rounded-lg border-2 ${
                      userData.goals ? 'border-blue-500 bg-blue-50' : 'border-gray-200 bg-gray-50'
                    }`}>
                      <Target className={`w-8 h-8 mx-auto mb-2 ${
                        userData.goals ? 'text-blue-600' : 'text-gray-400'
                      }`} />
                      <p className="text-xs font-medium">Goal Setter</p>
                    </div>
                    <div className={`text-center p-4 rounded-lg border-2 ${
                      userData.savedCourses.length > 0 ? 'border-purple-500 bg-purple-50' : 'border-gray-200 bg-gray-50'
                    }`}>
                      <Heart className={`w-8 h-8 mx-auto mb-2 ${
                        userData.savedCourses.length > 0 ? 'text-purple-600' : 'text-gray-400'
                      }`} />
                      <p className="text-xs font-medium">Explorer</p>
                    </div>
                    <div className={`text-center p-4 rounded-lg border-2 ${
                      profileCompletion >= 80 ? 'border-yellow-500 bg-yellow-50' : 'border-gray-200 bg-gray-50'
                    }`}>
                      <Award className={`w-8 h-8 mx-auto mb-2 ${
                        profileCompletion >= 80 ? 'text-yellow-600' : 'text-gray-400'
                      }`} />
                      <p className="text-xs font-medium">Achiever</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}