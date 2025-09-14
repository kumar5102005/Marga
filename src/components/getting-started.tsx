import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle, ArrowRight, BookOpen, Target, TrendingUp, User } from 'lucide-react';
import { Button } from './ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { UserData } from '../App';

interface GettingStartedProps {
  userData: UserData;
  onNavigate: (page: string) => void;
  onComplete: () => void;
}

export function GettingStarted({ userData, onNavigate, onComplete }: GettingStartedProps) {
  const steps = [
    {
      id: 1,
      title: 'Take Aptitude Quiz',
      description: 'Discover your interests, strengths, and personality traits',
      icon: BookOpen,
      completed: !!userData.quizResults,
      action: () => onNavigate('quiz'),
      time: '5-8 minutes'
    },
    {
      id: 2,
      title: 'Set Your Goals',
      description: 'Define your career aspirations and study preferences',
      icon: Target,
      completed: !!userData.goals,
      action: () => onNavigate('goals'),
      time: '3-5 minutes'
    },
    {
      id: 3,
      title: 'Explore Career Paths',
      description: 'Browse personalized career recommendations',
      icon: TrendingUp,
      completed: userData.savedCourses.length > 0,
      action: () => onNavigate('career-paths'),
      time: '10-15 minutes'
    },
    {
      id: 4,
      title: 'Complete Your Profile',
      description: 'Add additional information for better recommendations',
      icon: User,
      completed: false,
      action: () => onNavigate('profile'),
      time: '2-3 minutes'
    }
  ];

  const completedSteps = steps.filter(step => step.completed).length;
  const isComplete = completedSteps >= 3;

  return (
    <div className="min-h-screen p-4 pt-20">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-8"
        >
          <h1 className="text-3xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent mb-2">
            Getting Started
          </h1>
          <p className="text-gray-600">
            Complete these steps to unlock your personalized career guidance
          </p>
          
          <div className="mt-6 bg-white rounded-lg p-4 shadow-lg inline-block">
            <div className="flex items-center space-x-4">
              <div className="text-2xl font-bold text-purple-600">{completedSteps}/4</div>
              <div>
                <p className="text-sm font-medium">Steps Completed</p>
                <div className="w-40 bg-gray-200 rounded-full h-2 mt-1">
                  <div 
                    className="bg-gradient-to-r from-purple-600 to-pink-600 h-2 rounded-full transition-all duration-500"
                    style={{ width: `${(completedSteps / 4) * 100}%` }}
                  ></div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Steps */}
        <div className="space-y-6">
          {steps.map((step, index) => {
            const Icon = step.icon;
            return (
              <motion.div
                key={step.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <Card className={`border-0 shadow-lg transition-all duration-300 ${
                  step.completed 
                    ? 'bg-green-50 border-l-4 border-l-green-500' 
                    : 'bg-white/80 backdrop-blur-sm hover:shadow-xl'
                }`}>
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-4">
                        <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${
                          step.completed 
                            ? 'bg-green-500' 
                            : 'bg-gradient-to-r from-purple-500 to-pink-500'
                        }`}>
                          {step.completed ? (
                            <CheckCircle className="w-6 h-6 text-white" />
                          ) : (
                            <Icon className="w-6 h-6 text-white" />
                          )}
                        </div>
                        
                        <div className="flex-1">
                          <div className="flex items-center space-x-3">
                            <h3 className="text-lg font-semibold">{step.title}</h3>
                            <span className="text-xs bg-purple-100 text-purple-700 px-2 py-1 rounded-full">
                              {step.time}
                            </span>
                          </div>
                          <p className="text-gray-600 mt-1">{step.description}</p>
                        </div>
                      </div>
                      
                      <div className="flex-shrink-0">
                        {step.completed ? (
                          <div className="text-green-600 font-medium">Completed ✓</div>
                        ) : (
                          <Button onClick={step.action} className="bg-gradient-to-r from-purple-600 to-pink-600">
                            Start
                            <ArrowRight className="w-4 h-4 ml-2" />
                          </Button>
                        )}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            );
          })}
        </div>

        {/* Completion Message */}
        {isComplete && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="mt-8"
          >
            <Card className="border-0 shadow-xl bg-gradient-to-r from-green-500 to-emerald-600 text-white">
              <CardContent className="p-8 text-center">
                <CheckCircle className="w-16 h-16 mx-auto mb-4" />
                <h3 className="text-2xl font-bold mb-4">Congratulations!</h3>
                <p className="text-green-100 mb-6">
                  You've completed the essential steps. Your personalized career guidance is now ready!
                </p>
                <Button 
                  onClick={onComplete}
                  size="lg"
                  className="bg-white text-green-600 hover:bg-gray-100"
                >
                  Go to Dashboard
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Button>
              </CardContent>
            </Card>
          </motion.div>
        )}

        {/* Tips */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="mt-8"
        >
          <Card className="border-0 shadow-lg bg-blue-50">
            <CardHeader>
              <CardTitle className="text-blue-800">💡 Pro Tips</CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2 text-sm text-blue-700">
                <li>• Be honest in your quiz responses for accurate recommendations</li>
                <li>• Take your time setting goals - they shape your entire journey</li>
                <li>• Explore multiple career paths before making decisions</li>
                <li>• Save interesting careers and colleges for later review</li>
              </ul>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}