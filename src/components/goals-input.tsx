import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Target, Briefcase, GraduationCap, Lightbulb, ChevronRight, MapPin } from 'lucide-react';
import { Button } from './ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { RadioGroup, RadioGroupItem } from './ui/radio-group';
import { Label } from './ui/label';
import { Checkbox } from './ui/checkbox';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { UserData } from '../App';

interface GoalsInputProps {
  userData: UserData;
  onComplete: (goals: {
    primaryGoal: string;
    specificCareers: string[];
    studyPreferences: string[];
    location?: { state: string; city: string; };
  }) => void;
}

const primaryGoals = [
  {
    id: 'higher_studies',
    title: 'Higher Studies',
    description: 'Focus on academic excellence and advanced education',
    icon: GraduationCap,
    color: 'from-blue-500 to-cyan-500'
  },
  {
    id: 'career_job',
    title: 'Direct Career',
    description: 'Start working and gain practical experience',
    icon: Briefcase,
    color: 'from-green-500 to-emerald-500'
  },
  {
    id: 'entrepreneurship',
    title: 'Entrepreneurship',
    description: 'Start your own business or venture',
    icon: Lightbulb,
    color: 'from-purple-500 to-pink-500'
  },
  {
    id: 'explore',
    title: 'Explore Options',
    description: 'Take time to discover different possibilities',
    icon: Target,
    color: 'from-orange-500 to-red-500'
  }
];

const careerFields = [
  'Technology & Software',
  'Medicine & Healthcare',
  'Engineering',
  'Business & Finance',
  'Arts & Design',
  'Law & Legal Studies',
  'Education & Teaching',
  'Science & Research',
  'Media & Journalism',
  'Social Work',
  'Agriculture',
  'Sports & Fitness',
  'Government Services',
  'Entertainment',
  'Aviation',
  'Defense Forces'
];

const studyPreferences = [
  'Theoretical Learning',
  'Practical/Hands-on Learning',
  'Online Courses',
  'Traditional Classroom',
  'International Education',
  'Technical/Vocational Training',
  'Research-based Programs',
  'Industry Partnerships',
  'Creative Programs',
  'Competitive Exam Preparation'
];

const indianStates = [
  'Andhra Pradesh', 'Arunachal Pradesh', 'Assam', 'Bihar', 'Chhattisgarh', 'Goa', 'Gujarat',
  'Haryana', 'Himachal Pradesh', 'Jharkhand', 'Karnataka', 'Kerala', 'Madhya Pradesh',
  'Maharashtra', 'Manipur', 'Meghalaya', 'Mizoram', 'Nagaland', 'Odisha', 'Punjab',
  'Rajasthan', 'Sikkim', 'Tamil Nadu', 'Telangana', 'Tripura', 'Uttar Pradesh',
  'Uttarakhand', 'West Bengal', 'Delhi', 'Jammu and Kashmir', 'Ladakh'
];

const majorCities = [
  'Delhi', 'Mumbai', 'Bangalore', 'Hyderabad', 'Chennai', 'Kolkata', 'Pune', 'Ahmedabad',
  'Jaipur', 'Lucknow', 'Kanpur', 'Nagpur', 'Indore', 'Thane', 'Bhopal', 'Visakhapatnam',
  'Pimpri-Chinchwad', 'Patna', 'Vadodara', 'Ghaziabad', 'Ludhiana', 'Agra', 'Nashik',
  'Faridabad', 'Meerut', 'Rajkot', 'Kalyan-Dombivli', 'Vasai-Virar', 'Varanasi', 'Srinagar'
];

export function GoalsInput({ userData, onComplete }: GoalsInputProps) {
  const [selectedGoal, setSelectedGoal] = useState('');
  const [selectedCareers, setSelectedCareers] = useState<string[]>([]);
  const [selectedPreferences, setSelectedPreferences] = useState<string[]>([]);
  const [selectedState, setSelectedState] = useState('');
  const [selectedCity, setSelectedCity] = useState('');
  const [step, setStep] = useState(1);

  const handleCareerToggle = (career: string) => {
    setSelectedCareers(prev => 
      prev.includes(career) 
        ? prev.filter(c => c !== career)
        : [...prev, career]
    );
  };

  const handlePreferenceToggle = (preference: string) => {
    setSelectedPreferences(prev =>
      prev.includes(preference)
        ? prev.filter(p => p !== preference)
        : [...prev, preference]
    );
  };

  const handleNext = () => {
    if (step < 4) {
      setStep(step + 1);
    } else {
      onComplete({
        primaryGoal: selectedGoal,
        specificCareers: selectedCareers,
        studyPreferences: selectedPreferences,
        location: { state: selectedState, city: selectedCity }
      });
    }
  };

  const canProceed = () => {
    switch (step) {
      case 1: return selectedGoal !== '';
      case 2: return selectedCareers.length > 0;
      case 3: return selectedPreferences.length > 0;
      case 4: return selectedState !== '' && selectedCity !== '';
      default: return false;
    }
  };

  return (
    <div className="min-h-screen p-4 pt-20">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent mb-2">
            Define Your Goals
          </h1>
          <p className="text-gray-600">
            Help us understand your aspirations to provide personalized recommendations
          </p>
          
          {/* Step Indicator */}
          <div className="flex justify-center items-center space-x-4 mt-6">
            {[1, 2, 3, 4].map((stepNum) => (
              <div key={stepNum} className="flex items-center">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium transition-colors ${
                  step >= stepNum
                    ? 'bg-purple-500 text-white'
                    : 'bg-gray-200 text-gray-500'
                }`}>
                  {stepNum}
                </div>
                {stepNum < 4 && (
                  <div className={`w-12 h-1 mx-2 transition-colors ${
                    step > stepNum ? 'bg-purple-500' : 'bg-gray-200'
                  }`} />
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Step Content */}
        <motion.div
          key={step}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.3 }}
        >
          {step === 1 && (
            <Card className="border-0 shadow-xl bg-white/80 backdrop-blur-sm">
              <CardHeader className="text-center">
                <CardTitle className="text-xl">What's your primary goal after Class {userData.class}?</CardTitle>
                <CardDescription>
                  Choose the option that best aligns with your immediate plans
                </CardDescription>
              </CardHeader>
              <CardContent>
                <RadioGroup value={selectedGoal} onValueChange={setSelectedGoal} className="space-y-4">
                  {primaryGoals.map((goal) => {
                    const Icon = goal.icon;
                    return (
                      <motion.div
                        key={goal.id}
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                      >
                        <div className={`flex items-center space-x-4 p-6 rounded-lg border-2 transition-all cursor-pointer ${
                          selectedGoal === goal.id
                            ? 'border-purple-500 bg-purple-50'
                            : 'border-gray-200 hover:border-purple-300'
                        }`}>
                          <RadioGroupItem value={goal.id} id={goal.id} />
                          <div className={`w-12 h-12 rounded-lg bg-gradient-to-r ${goal.color} flex items-center justify-center`}>
                            <Icon className="w-6 h-6 text-white" />
                          </div>
                          <div className="flex-1">
                            <Label htmlFor={goal.id} className="text-lg font-medium cursor-pointer">
                              {goal.title}
                            </Label>
                            <p className="text-gray-600 text-sm">{goal.description}</p>
                          </div>
                        </div>
                      </motion.div>
                    );
                  })}
                </RadioGroup>
              </CardContent>
            </Card>
          )}

          {step === 2 && (
            <Card className="border-0 shadow-xl bg-white/80 backdrop-blur-sm">
              <CardHeader className="text-center">
                <CardTitle className="text-xl">Which career fields interest you?</CardTitle>
                <CardDescription>
                  Select all areas that you'd like to explore (choose at least one)
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-3">
                  {careerFields.map((career) => (
                    <motion.div
                      key={career}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      <div className={`flex items-center space-x-3 p-4 rounded-lg border-2 transition-all cursor-pointer ${
                        selectedCareers.includes(career)
                          ? 'border-purple-500 bg-purple-50'
                          : 'border-gray-200 hover:border-purple-300'
                      }`}>
                        <Checkbox
                          id={career}
                          checked={selectedCareers.includes(career)}
                          onCheckedChange={() => handleCareerToggle(career)}
                        />
                        <Label htmlFor={career} className="flex-1 cursor-pointer text-sm">
                          {career}
                        </Label>
                      </div>
                    </motion.div>
                  ))}
                </div>
                {selectedCareers.length > 0 && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mt-4 p-3 bg-blue-50 rounded-lg"
                  >
                    <p className="text-sm text-blue-800">
                      Selected: {selectedCareers.length} field{selectedCareers.length > 1 ? 's' : ''}
                    </p>
                  </motion.div>
                )}
              </CardContent>
            </Card>
          )}

          {step === 3 && (
            <Card className="border-0 shadow-xl bg-white/80 backdrop-blur-sm">
              <CardHeader className="text-center">
                <CardTitle className="text-xl">What are your study preferences?</CardTitle>
                <CardDescription>
                  Help us understand how you prefer to learn and study
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-2 gap-3">
                  {studyPreferences.map((preference) => (
                    <motion.div
                      key={preference}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      <div className={`flex items-center space-x-3 p-4 rounded-lg border-2 transition-all cursor-pointer ${
                        selectedPreferences.includes(preference)
                          ? 'border-purple-500 bg-purple-50'
                          : 'border-gray-200 hover:border-purple-300'
                      }`}>
                        <Checkbox
                          id={preference}
                          checked={selectedPreferences.includes(preference)}
                          onCheckedChange={() => handlePreferenceToggle(preference)}
                        />
                        <Label htmlFor={preference} className="flex-1 cursor-pointer text-sm">
                          {preference}
                        </Label>
                      </div>
                    </motion.div>
                  ))}
                </div>
                {selectedPreferences.length > 0 && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mt-4 p-3 bg-green-50 rounded-lg"
                  >
                    <p className="text-sm text-green-800">
                      Selected: {selectedPreferences.length} preference{selectedPreferences.length > 1 ? 's' : ''}
                    </p>
                  </motion.div>
                )}
              </CardContent>
            </Card>
          )}

          {step === 4 && (
            <Card className="border-0 shadow-xl bg-white/80 backdrop-blur-sm">
              <CardHeader className="text-center">
                <CardTitle className="text-xl flex items-center justify-center space-x-2">
                  <MapPin className="w-5 h-5 text-purple-600" />
                  <span>Where are you located?</span>
                </CardTitle>
                <CardDescription>
                  We'll show you nearby government colleges and location-specific opportunities
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="state">State</Label>
                    <Select value={selectedState} onValueChange={setSelectedState}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select your state" />
                      </SelectTrigger>
                      <SelectContent>
                        {indianStates.map((state) => (
                          <SelectItem key={state} value={state}>
                            {state}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="city">City</Label>
                    <Select value={selectedCity} onValueChange={setSelectedCity}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select your city" />
                      </SelectTrigger>
                      <SelectContent>
                        {majorCities.map((city) => (
                          <SelectItem key={city} value={city}>
                            {city}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                {selectedState && selectedCity && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="p-4 bg-green-50 rounded-lg"
                  >
                    <div className="flex items-center space-x-2 mb-2">
                      <MapPin className="w-4 h-4 text-green-600" />
                      <span className="font-medium text-green-800">Location Confirmed</span>
                    </div>
                    <p className="text-sm text-green-700">
                      We'll show you government colleges and opportunities in {selectedCity}, {selectedState}
                    </p>
                  </motion.div>
                )}

                <div className="p-4 bg-blue-50 rounded-lg">
                  <h4 className="font-medium text-blue-800 mb-2">Why we need your location:</h4>
                  <ul className="text-sm text-blue-700 space-y-1">
                    <li>• Find nearby government colleges and universities</li>
                    <li>• Show location-specific scholarship opportunities</li>
                    <li>• Provide regional job market insights</li>
                    <li>• Connect with local career counselors</li>
                  </ul>
                </div>
              </CardContent>
            </Card>
          )}
        </motion.div>

        {/* Navigation */}
        <div className="flex justify-between items-center mt-8">
          <Button
            variant="outline"
            onClick={() => setStep(step - 1)}
            disabled={step === 1}
          >
            Previous
          </Button>

          <Button
            onClick={handleNext}
            disabled={!canProceed()}
            className="flex items-center space-x-2 bg-gradient-to-r from-purple-600 to-pink-600"
          >
            <span>{step === 4 ? 'Complete Setup' : 'Next'}</span>
            <ChevronRight className="w-4 h-4" />
          </Button>
        </div>
      </div>
    </div>
  );
}