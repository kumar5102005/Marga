import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { BookOpen, TrendingUp, Target, Users, ArrowRight, GraduationCap, Star, Quote, MessageCircle, X } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { AIChatbot } from './ai-chatbot';
import { useAuth } from './simple-auth-provider';
import { toast } from 'sonner@2.0.3';

export function Homepage() {
  const { signUp, signIn, loading } = useAuth();
  const [activeTab, setActiveTab] = useState('login');
  const [showChatbot, setShowChatbot] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    class: '' as '10' | '12' | ''
  });

  // Demo user data for chatbot on homepage
  const demoUserData = {
    id: 'demo',
    name: 'Guest User',
    email: 'guest@marga.in',
    class: '10' as '10' | '12',
    savedCourses: [],
    savedColleges: [],
    quizResults: {
      interests: ['Technology', 'Science'],
      strengths: ['Analytical', 'Creative'],
      scores: { analytical: 3, creative: 2, social: 1, helpful: 2 }
    },
    goals: {
      primaryGoal: 'Explore career options',
      specificCareers: ['Engineer', 'Doctor'],
      studyPreferences: ['Online', 'Self-paced']
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.email || !formData.password) {
      toast.error('Please fill in all required fields');
      return;
    }

    try {
      if (activeTab === 'signup') {
        if (!formData.name || !formData.class) {
          toast.error('Please fill in all required fields');
          return;
        }

        const { error } = await signUp(formData.email, formData.password, {
          name: formData.name,
          class: formData.class
        });

        if (error) {
          toast.error(error.message || 'Failed to create account');
        } else {
          toast.success('Account created successfully! Please check your email for verification.');
        }
      } else {
        const { error } = await signIn(formData.email, formData.password);
        
        if (error) {
          toast.error(error.message || 'Failed to sign in');
        } else {
          toast.success('Welcome back to MARGA!');
        }
      }
    } catch (error) {
      toast.error('An unexpected error occurred');
    }
  };

  const features = [
    {
      icon: BookOpen,
      title: 'Aptitude Assessment',
      description: 'Discover your strengths and interests through our comprehensive quiz'
    },
    {
      icon: Target,
      title: 'Goal Setting',
      description: 'Define your career aspirations and educational objectives'
    },
    {
      icon: TrendingUp,
      title: 'Career Mapping',
      description: 'Visualize your career paths with interactive flowcharts and animations'
    },
    {
      icon: GraduationCap,
      title: 'College Guidance',
      description: 'Find the best colleges and courses aligned with your goals'
    }
  ];

  const reviews = [
    {
      name: 'Priya Sharma',
      class: 'Class 12 Student',
      location: 'Mumbai, Maharashtra',
      rating: 5,
      review: 'MARGA helped me choose the right stream after 10th. The AI recommendations were spot-on and I got into my dream engineering college!',
      image: '👩‍🎓'
    },
    {
      name: 'Arjun Patel',
      class: 'Class 10 Graduate',
      location: 'Ahmedabad, Gujarat',
      rating: 5,
      review: 'The career guidance was amazing! I never knew there were so many opportunities in commerce. Now I\'m confidently pursuing CA.',
      image: '👨‍💼'
    },
    {
      name: 'Sneha Reddy',
      class: 'Class 12 Graduate',
      location: 'Hyderabad, Telangana',
      rating: 5,
      review: 'The platform showed me nearby government colleges I never knew existed. Saved me thousands in fees and got quality education!',
      image: '👩‍🔬'
    },
    {
      name: 'Rahul Singh',
      class: 'Working Professional',
      location: 'Delhi, India',
      rating: 5,
      review: 'As a parent, this platform gave me and my daughter clear direction. The location-based college recommendations were very helpful.',
      image: '👨‍👧'
    },
    {
      name: 'Kavya Nair',
      class: 'Class 12 Student',
      location: 'Kerala, India',
      rating: 5,
      review: 'The AI-powered recommendations matched my interests perfectly. I discovered my passion for biotechnology through this platform!',
      image: '👩‍🎓'
    },
    {
      name: 'Vikram Joshi',
      class: 'Class 10 Student',
      location: 'Pune, Maharashtra',
      rating: 5,
      review: 'Easy to use interface and the quiz results really helped me understand my strengths. Highly recommend to all students!',
      image: '👨‍🎓'
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <div className="relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <h1 className="text-5xl lg:text-6xl font-bold bg-gradient-to-r from-purple-600 via-pink-600 to-blue-600 bg-clip-text text-transparent leading-tight">
                MARGA
              </h1>
              <p className="text-2xl text-gray-700 mt-2 font-medium">
                Plan Your Future
              </p>
              <p className="text-xl text-gray-600 mt-6 leading-relaxed">
                Get personalized career guidance and educational recommendations 
                tailored for students after Class 10 and 12
              </p>
              
              <div className="flex flex-wrap gap-4 mt-8">
                <div className="flex items-center space-x-2 bg-white rounded-full px-4 py-2 shadow-sm">
                  <Users className="w-4 h-4 text-purple-500" />
                  <span className="text-sm text-gray-600">10,000+ Students Guided</span>
                </div>
                <div className="flex items-center space-x-2 bg-white rounded-full px-4 py-2 shadow-sm">
                  <GraduationCap className="w-4 h-4 text-blue-500" />
                  <span className="text-sm text-gray-600">500+ Career Paths</span>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="lg:pl-8"
            >
              <Card className="shadow-2xl border-0 bg-white/80 backdrop-blur-sm">
                <CardHeader className="text-center">
                  <CardTitle className="text-2xl">Get Started Today</CardTitle>
                  <CardDescription>
                    Join thousands of students on their career journey
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
                    <TabsList className="grid w-full grid-cols-2 mb-6">
                      <TabsTrigger value="login">Login</TabsTrigger>
                      <TabsTrigger value="signup">Sign Up</TabsTrigger>
                    </TabsList>
                    
                    <TabsContent value="login" className="space-y-4">
                      <form onSubmit={handleSubmit} className="space-y-4">
                        <div className="space-y-2">
                          <Label htmlFor="email">Email</Label>
                          <Input
                            id="email"
                            type="email"
                            placeholder="your@email.com"
                            value={formData.email}
                            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                            required
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="password">Password</Label>
                          <Input
                            id="password"
                            type="password"
                            placeholder="••••••••"
                            value={formData.password}
                            onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                            required
                          />
                        </div>
                        <Button 
                          type="submit" 
                          className="w-full bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700"
                          disabled={loading}
                        >
                          {loading ? 'Signing in...' : 'Continue to Dashboard'}
                          <ArrowRight className="w-4 h-4 ml-2" />
                        </Button>
                      </form>
                    </TabsContent>
                    
                    <TabsContent value="signup" className="space-y-4">
                      <form onSubmit={handleSubmit} className="space-y-4">
                        <div className="space-y-2">
                          <Label htmlFor="name">Full Name</Label>
                          <Input
                            id="name"
                            placeholder="Enter your full name"
                            value={formData.name}
                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                            required
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="signup-email">Email</Label>
                          <Input
                            id="signup-email"
                            type="email"
                            placeholder="your@email.com"
                            value={formData.email}
                            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                            required
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="class">Current Class</Label>
                          <Select value={formData.class} onValueChange={(value: '10' | '12') => setFormData({ ...formData, class: value })}>
                            <SelectTrigger>
                              <SelectValue placeholder="Select your class" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="10">Class 10 (Completed/Current)</SelectItem>
                              <SelectItem value="12">Class 12 (Completed/Current)</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="signup-password">Password</Label>
                          <Input
                            id="signup-password"
                            type="password"
                            placeholder="Create a password"
                            value={formData.password}
                            onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                            required
                          />
                        </div>
                        <Button 
                          type="submit" 
                          className="w-full bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700"
                          disabled={loading}
                        >
                          {loading ? 'Creating Account...' : 'Start My Journey'}
                          <ArrowRight className="w-4 h-4 ml-2" />
                        </Button>
                      </form>
                    </TabsContent>
                  </Tabs>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </div>

        {/* Decorative Elements */}
        <div className="absolute top-20 left-10 w-20 h-20 bg-purple-200 rounded-full opacity-20 animate-pulse"></div>
        <div className="absolute bottom-20 right-10 w-32 h-32 bg-pink-200 rounded-full opacity-20 animate-pulse" style={{ animationDelay: '1s' }}></div>
        <div className="absolute top-1/2 right-1/4 w-16 h-16 bg-blue-200 rounded-full opacity-20 animate-pulse" style={{ animationDelay: '2s' }}></div>
      </div>

      {/* Features Section */}
      <div className="py-20 bg-white/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-800 mb-4">
              How MARGA Works
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Our step-by-step approach helps you discover your potential and plan your future with confidence
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <Card className="text-center border-0 shadow-lg hover:shadow-xl transition-shadow duration-300 bg-white/80 backdrop-blur-sm">
                  <CardHeader>
                    <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full flex items-center justify-center mx-auto mb-4">
                      <feature.icon className="w-8 h-8 text-white" />
                    </div>
                    <CardTitle className="text-lg">{feature.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <CardDescription className="text-gray-600">
                      {feature.description}
                    </CardDescription>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Reviews Section */}
      <div className="py-20 bg-gradient-to-br from-purple-50 to-pink-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-800 mb-4">
              What Students & Parents Say
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Join thousands of satisfied students who found their perfect career path with our guidance
            </p>
            <div className="flex items-center justify-center space-x-2 mt-4">
              <div className="flex space-x-1">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star key={star} className="w-5 h-5 text-yellow-400 fill-current" />
                ))}
              </div>
              <span className="text-gray-600 font-medium">4.9/5 from 10,000+ reviews</span>
            </div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {reviews.map((review, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <Card className="border-0 shadow-lg hover:shadow-xl transition-all duration-300 bg-white/80 backdrop-blur-sm h-full">
                  <CardHeader className="pb-4">
                    <div className="flex items-start space-x-4">
                      <div className="text-3xl">{review.image}</div>
                      <div className="flex-1">
                        <div className="flex items-center space-x-2 mb-1">
                          <h4 className="font-semibold text-gray-800">{review.name}</h4>
                          <div className="flex space-x-1">
                            {[1, 2, 3, 4, 5].map((star) => (
                              <Star 
                                key={star} 
                                className={`w-3 h-3 ${
                                  star <= review.rating 
                                    ? 'text-yellow-400 fill-current' 
                                    : 'text-gray-300'
                                }`} 
                              />
                            ))}
                          </div>
                        </div>
                        <p className="text-sm text-gray-500">{review.class}</p>
                        <p className="text-xs text-gray-400">{review.location}</p>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="relative">
                      <Quote className="absolute top-0 left-0 w-6 h-6 text-purple-200 -translate-x-1 -translate-y-2" />
                      <p className="text-gray-600 italic pl-4">
                        "{review.review}"
                      </p>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>

          {/* Call to Action */}
          <div className="text-center mt-16">
            <div className="bg-white/60 backdrop-blur-sm rounded-2xl p-8 shadow-xl">
              <h3 className="text-2xl font-bold text-gray-800 mb-4">
                Ready to Start Your Journey?
              </h3>
              <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
                Join thousands of students who have successfully planned their careers with our AI-powered guidance platform.
              </p>
              <div className="flex flex-wrap gap-4 justify-center">
                <div className="flex items-center space-x-2 bg-green-100 rounded-full px-4 py-2">
                  <span className="text-sm text-green-800">✓ Free to Use</span>
                </div>
                <div className="flex items-center space-x-2 bg-blue-100 rounded-full px-4 py-2">
                  <span className="text-sm text-blue-800">✓ AI-Powered</span>
                </div>
                <div className="flex items-center space-x-2 bg-purple-100 rounded-full px-4 py-2">
                  <span className="text-sm text-purple-800">✓ Personalized Results</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* AI Chatbot */}
      <AnimatePresence>
        {showChatbot && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50"
            onClick={() => setShowChatbot(false)}
          >
            <div onClick={(e) => e.stopPropagation()}>
              <AIChatbot 
                onClose={() => setShowChatbot(false)} 
                userData={demoUserData}
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Chat Button */}
      <motion.button
        onClick={() => setShowChatbot(true)}
        className="fixed bottom-6 right-6 bg-gradient-to-r from-blue-500 to-purple-600 text-white p-4 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 z-40"
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        initial={{ opacity: 0, y: 100 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 1 }}
      >
        <MessageCircle className="w-6 h-6" />
        <div className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center animate-pulse">
          !
        </div>
      </motion.button>
    </div>
  );
}