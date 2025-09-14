import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Brain, Clock, CheckCircle } from 'lucide-react';
import { Button } from './ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Progress } from './ui/progress';
import { RadioGroup, RadioGroupItem } from './ui/radio-group';
import { Label } from './ui/label';
import { UserData } from '../App';

interface QuizProps {
  userData: UserData;
  onComplete: (results: {
    interests: string[];
    strengths: string[];
    scores: Record<string, number>;
  }) => void;
}

const quizQuestions = [
  {
    id: 1,
    category: 'interests',
    question: 'Which activities do you enjoy most in your free time?',
    options: [
      { id: 'a', text: 'Building or fixing things with your hands', category: 'technical' },
      { id: 'b', text: 'Reading books or writing stories', category: 'literary' },
      { id: 'c', text: 'Drawing, painting, or creating art', category: 'creative' },
      { id: 'd', text: 'Playing sports or outdoor activities', category: 'physical' }
    ]
  },
  {
    id: 2,
    category: 'strengths',
    question: 'What do your friends and family often say you\'re good at?',
    options: [
      { id: 'a', text: 'Solving problems and thinking logically', category: 'analytical' },
      { id: 'b', text: 'Communicating and helping others', category: 'social' },
      { id: 'c', text: 'Being creative and coming up with new ideas', category: 'creative' },
      { id: 'd', text: 'Leading groups and organizing events', category: 'leadership' }
    ]
  },
  {
    id: 3,
    category: 'interests',
    question: 'Which subject do you find most engaging?',
    options: [
      { id: 'a', text: 'Mathematics and Science', category: 'analytical' },
      { id: 'b', text: 'Languages and Literature', category: 'literary' },
      { id: 'c', text: 'Arts and Music', category: 'creative' },
      { id: 'd', text: 'Social Studies and History', category: 'social' }
    ]
  },
  {
    id: 4,
    category: 'strengths',
    question: 'In group projects, you usually...',
    options: [
      { id: 'a', text: 'Take charge and organize the team', category: 'leadership' },
      { id: 'b', text: 'Focus on research and analysis', category: 'analytical' },
      { id: 'c', text: 'Come up with creative solutions', category: 'creative' },
      { id: 'd', text: 'Help everyone work together smoothly', category: 'social' }
    ]
  },
  {
    id: 5,
    category: 'interests',
    question: 'What type of work environment appeals to you most?',
    options: [
      { id: 'a', text: 'A laboratory or research facility', category: 'analytical' },
      { id: 'b', text: 'An office with lots of teamwork', category: 'social' },
      { id: 'c', text: 'A creative studio or workshop', category: 'creative' },
      { id: 'd', text: 'Outdoors or traveling to different places', category: 'physical' }
    ]
  },
  {
    id: 6,
    category: 'strengths',
    question: 'When facing a difficult problem, you tend to...',
    options: [
      { id: 'a', text: 'Break it down into smaller, logical steps', category: 'analytical' },
      { id: 'b', text: 'Discuss it with others to get different perspectives', category: 'social' },
      { id: 'c', text: 'Look for innovative and unconventional solutions', category: 'creative' },
      { id: 'd', text: 'Take action quickly and adjust as you go', category: 'leadership' }
    ]
  },
  {
    id: 7,
    category: 'interests',
    question: 'Which of these achievements would make you most proud?',
    options: [
      { id: 'a', text: 'Discovering something new or solving a complex puzzle', category: 'analytical' },
      { id: 'b', text: 'Helping someone overcome a difficult challenge', category: 'social' },
      { id: 'c', text: 'Creating something beautiful or meaningful', category: 'creative' },
      { id: 'd', text: 'Leading a successful team or project', category: 'leadership' }
    ]
  },
  {
    id: 8,
    category: 'strengths',
    question: 'Your ideal way to spend a weekend would be...',
    options: [
      { id: 'a', text: 'Learning a new skill or exploring a hobby', category: 'analytical' },
      { id: 'b', text: 'Spending quality time with friends and family', category: 'social' },
      { id: 'c', text: 'Working on a personal creative project', category: 'creative' },
      { id: 'd', text: 'Planning and organizing a fun event', category: 'leadership' }
    ]
  }
];

export function AptitudeQuiz({ userData, onComplete }: QuizProps) {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [isCompleted, setIsCompleted] = useState(false);
  const [results, setResults] = useState<any>(null);

  const handleAnswer = (optionId: string) => {
    setAnswers({ ...answers, [currentQuestion]: optionId });
  };

  const nextQuestion = () => {
    if (currentQuestion < quizQuestions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      completeQuiz();
    }
  };

  const prevQuestion = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1);
    }
  };

  const completeQuiz = () => {
    const categoryScores: Record<string, number> = {};
    const interests: string[] = [];
    const strengths: string[] = [];

    Object.entries(answers).forEach(([questionIndex, optionId]) => {
      const question = quizQuestions[parseInt(questionIndex)];
      const option = question.options.find(opt => opt.id === optionId);
      
      if (option) {
        const category = option.category;
        categoryScores[category] = (categoryScores[category] || 0) + 1;
        
        if (question.category === 'interests' && !interests.includes(category)) {
          interests.push(category);
        } else if (question.category === 'strengths' && !strengths.includes(category)) {
          strengths.push(category);
        }
      }
    });

    const quizResults = {
      interests: interests.slice(0, 3),
      strengths: strengths.slice(0, 3),
      scores: categoryScores
    };

    setResults(quizResults);
    setIsCompleted(true);
    
    setTimeout(() => {
      onComplete(quizResults);
    }, 3000);
  };

  const progress = ((currentQuestion + 1) / quizQuestions.length) * 100;
  const currentQ = quizQuestions[currentQuestion];

  if (isCompleted) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4">
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="max-w-2xl w-full"
        >
          <Card className="text-center border-0 shadow-2xl bg-white/80 backdrop-blur-sm">
            <CardHeader className="pb-4">
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.3, type: "spring", bounce: 0.5 }}
                className="w-20 h-20 bg-gradient-to-br from-green-400 to-blue-500 rounded-full flex items-center justify-center mx-auto mb-6"
              >
                <CheckCircle className="w-10 h-10 text-white" />
              </motion.div>
              <CardTitle className="text-3xl text-green-600">Quiz Completed!</CardTitle>
              <CardDescription className="text-lg">
                Great job, {userData.name}! We're analyzing your responses to create personalized recommendations.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div className="bg-purple-50 p-4 rounded-lg">
                    <p className="font-medium text-purple-800">Top Interests</p>
                    <p className="text-purple-600 capitalize">{results?.interests.join(', ')}</p>
                  </div>
                  <div className="bg-blue-50 p-4 rounded-lg">
                    <p className="font-medium text-blue-800">Key Strengths</p>
                    <p className="text-blue-600 capitalize">{results?.strengths.join(', ')}</p>
                  </div>
                </div>
                
                <motion.div
                  className="flex items-center justify-center space-x-2 text-gray-600"
                  animate={{ opacity: [1, 0.5, 1] }}
                  transition={{ repeat: Infinity, duration: 2 }}
                >
                  <Brain className="w-5 h-5" />
                  <span>Preparing your personalized career insights...</span>
                </motion.div>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen p-4 pt-20">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent mb-2">
            Aptitude Assessment
          </h1>
          <p className="text-gray-600">
            Help us understand your interests and strengths to provide better career guidance
          </p>
          
          <div className="flex items-center justify-center space-x-4 mt-6">
            <Clock className="w-5 h-5 text-gray-400" />
            <span className="text-sm text-gray-500">About 5-8 minutes</span>
            <span className="text-sm text-gray-400">•</span>
            <span className="text-sm text-gray-500">Question {currentQuestion + 1} of {quizQuestions.length}</span>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="mb-8">
          <Progress value={progress} className="h-2" />
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={currentQuestion}
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
            transition={{ duration: 0.3 }}
          >
            <Card className="border-0 shadow-xl bg-white/80 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="text-xl">{currentQ.question}</CardTitle>
                <CardDescription>
                  Choose the option that best describes you
                </CardDescription>
              </CardHeader>
              <CardContent>
                <RadioGroup
                  value={answers[currentQuestion] || ''}
                  onValueChange={handleAnswer}
                  className="space-y-4"
                >
                  {currentQ.options.map((option) => (
                    <motion.div
                      key={option.id}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      <div className={`flex items-center space-x-3 p-4 rounded-lg border-2 transition-all cursor-pointer ${
                        answers[currentQuestion] === option.id
                          ? 'border-purple-500 bg-purple-50'
                          : 'border-gray-200 hover:border-purple-300'
                      }`}>
                        <RadioGroupItem value={option.id} id={option.id} />
                        <Label htmlFor={option.id} className="flex-1 cursor-pointer">
                          {option.text}
                        </Label>
                      </div>
                    </motion.div>
                  ))}
                </RadioGroup>
              </CardContent>
            </Card>
          </motion.div>
        </AnimatePresence>

        {/* Navigation */}
        <div className="flex justify-between items-center mt-8">
          <div className="flex items-center space-x-2">
            <Button
              variant="outline"
              onClick={prevQuestion}
              disabled={currentQuestion === 0}
              className="flex items-center space-x-2"
            >
              <ChevronLeft className="w-4 h-4" />
              <span>Previous</span>
            </Button>
          </div>

          <div className="flex space-x-2">
            {quizQuestions.map((_, index) => (
              <div
                key={index}
                className={`w-3 h-3 rounded-full transition-colors ${
                  index < currentQuestion
                    ? 'bg-green-500'
                    : index === currentQuestion
                    ? 'bg-purple-500'
                    : 'bg-gray-200'
                }`}
              />
            ))}
          </div>

          <Button
            onClick={nextQuestion}
            disabled={!answers[currentQuestion]}
            className="flex items-center space-x-2 bg-gradient-to-r from-purple-600 to-pink-600"
          >
            <span>{currentQuestion === quizQuestions.length - 1 ? 'Complete' : 'Next'}</span>
            <ChevronRight className="w-4 h-4" />
          </Button>
        </div>
      </div>
    </div>
  );
}