import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  X, Send, Bot, User, Sparkles, BookOpen, GraduationCap, 
  MapPin, Star, TrendingUp, Lightbulb, MessageCircle
} from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { UserData } from '../App';

interface AIChatbotProps {
  onClose: () => void;
  userData: UserData;
}

interface Message {
  id: string;
  type: 'user' | 'bot';
  content: string;
  timestamp: Date;
  suggestions?: string[];
}

export function AIChatbot({ onClose, userData }: AIChatbotProps) {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      type: 'bot',
      content: `Hi ${userData.name}! 👋 I'm MARGA AI, your personal career guidance assistant. I can help you with careers, colleges, courses, and study plans. What would you like to know?`,
      timestamp: new Date(),
      suggestions: [
        'Best colleges for engineering',
        'Career options after 12th science',
        'Entrance exam preparation tips',
        'Scholarship opportunities'
      ]
    }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const getAIResponse = (userMessage: string): string => {
    const message = userMessage.toLowerCase();
    
    // Career-related queries
    if (message.includes('career') || message.includes('job')) {
      if (userData.class === '10') {
        return `Based on your profile, here are some career guidance tips:\n\n• **Science (PCM)**: Great for engineering, technology, and research careers\n• **Science (PCB)**: Perfect for medical and life sciences\n• **Commerce**: Ideal for business, finance, and management\n• **Arts**: Excellent for creative, legal, and social careers\n\nYour quiz results show interest in ${userData.quizResults?.interests[0] || 'multiple areas'}. Would you like specific career details for any stream?`;
      } else {
        return `For Class 12 students, here are trending career options:\n\n• **Technology**: Software Development, Data Science, AI/ML\n• **Healthcare**: Medicine, Nursing, Physiotherapy\n• **Business**: CA, MBA, Investment Banking\n• **Creative**: Design, Media, Content Creation\n\nBased on your strengths in ${userData.quizResults?.strengths[0] || 'various areas'}, I'd recommend exploring technology and ${userData.quizResults?.interests[0] || 'your interest areas'} further.`;
      }
    }

    // College-related queries
    if (message.includes('college') || message.includes('university')) {
      const location = userData.location?.city || 'your area';
      return `Here are some top colleges in ${location}:\n\n**Government Colleges:**\n• IIT ${location === 'Delhi' ? 'Delhi' : location}\n• ${location} University\n• Government Medical College\n\n**Admission Process:**\n• Engineering: JEE Main/Advanced\n• Medical: NEET UG\n• Arts/Commerce: CUET\n\nWould you like specific information about fees, placements, or admission requirements?`;
    }

    // Entrance exam queries
    if (message.includes('exam') || message.includes('preparation') || message.includes('jee') || message.includes('neet')) {
      return `Here's your entrance exam roadmap:\n\n**For Engineering (JEE):**\n• Start with NCERT fundamentals\n• Practice 3-4 hours daily\n• Take regular mock tests\n• Focus on Physics, Chemistry, Math\n\n**For Medical (NEET):**\n• Biology is crucial (50% weightage)\n• NCERT is the bible for NEET\n• Practice MCQs daily\n• Focus on concepts, not cramming\n\n**Study Schedule:**\n• 6-8 hours daily study\n• 2 hours for each subject\n• 1 hour for revision\n• Regular breaks and exercise\n\nNeed a detailed study plan for any specific exam?`;
    }

    // Scholarship queries
    if (message.includes('scholarship') || message.includes('financial') || message.includes('money')) {
      return `Available scholarships for you:\n\n**Government Scholarships:**\n• National Scholarship Portal (NSP)\n• Merit-cum-Means Scholarship\n• State Government Scholarships\n• SC/ST/OBC Scholarships\n\n**Private Scholarships:**\n• Kishore Vaigyanik Protsahan Yojana (KVPY)\n• INSPIRE Scholarship\n• Aditya Birla Group Scholarships\n• Tata Trusts Scholarships\n\n**Application Tips:**\n• Apply early (deadlines are strict)\n• Keep all documents ready\n• Maintain good academic record\n• Apply to multiple scholarships\n\nWould you like help with scholarship applications?`;
    }

    // Stream selection for Class 10
    if (message.includes('stream') || message.includes('subject')) {
      if (userData.class === '10') {
        return `Based on your aptitude results, here are my stream recommendations:\n\n**Science (PCM)** - ${userData.quizResults?.interests.includes('Technology') ? '92% match' : '75% match'}\n• Best for: Engineering, Technology, Research\n• Careers: Software Engineer, Data Scientist, Researcher\n\n**Science (PCB)** - ${userData.quizResults?.interests.includes('Science') ? '88% match' : '70% match'}\n• Best for: Medical, Life Sciences, Research\n• Careers: Doctor, Biotechnologist, Researcher\n\n**Commerce** - ${userData.quizResults?.interests.includes('Business') ? '85% match' : '65% match'}\n• Best for: Business, Finance, Management\n• Careers: CA, Investment Banker, Entrepreneur\n\nWhich stream interests you most? I can provide detailed subject information.`;
      }
    }

    // Location-based queries
    if (message.includes('near me') || message.includes('location') || message.includes('city')) {
      const location = userData.location?.city || 'your area';
      return `Colleges and opportunities in ${location}:\n\n**Top Institutions:**\n• Government colleges with low fees\n• High placement rates (70-95%)\n• Strong alumni networks\n• Industry connections\n\n**Local Advantages:**\n• Lower accommodation costs\n• Family support nearby\n• Regional reservation benefits\n• Local industry connections\n\n**Next Steps:**\n• Visit college websites\n• Attend admission counseling\n• Check eligibility criteria\n• Prepare for entrance exams\n\nWant specific college details for ${location}?`;
    }

    // Default response
    return `I understand you're asking about "${userMessage}". Here's how I can help you:\n\n• **Career Guidance**: Explore career options based on your interests\n• **College Information**: Find colleges, fees, and admission processes\n• **Entrance Exams**: Get preparation strategies and study plans\n• **Scholarships**: Discover funding opportunities\n• **Stream Selection**: Choose the right subjects for Class 11\n\nTry asking something like "What careers are good for science students?" or "Tell me about engineering colleges in Delhi."`;
  };

  const handleSendMessage = async () => {
    if (!inputValue.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      type: 'user',
      content: inputValue,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInputValue('');
    setIsTyping(true);

    // Simulate AI thinking time
    setTimeout(() => {
      const botResponse: Message = {
        id: (Date.now() + 1).toString(),
        type: 'bot',
        content: getAIResponse(inputValue),
        timestamp: new Date(),
        suggestions: getBotSuggestions(inputValue)
      };

      setMessages(prev => [...prev, botResponse]);
      setIsTyping(false);
    }, 1500);
  };

  const getBotSuggestions = (userMessage: string): string[] => {
    const message = userMessage.toLowerCase();
    
    if (message.includes('career')) {
      return ['Show me salary ranges', 'Which skills do I need?', 'Job market trends'];
    }
    if (message.includes('college')) {
      return ['Admission requirements', 'Fee structure', 'Placement statistics'];
    }
    if (message.includes('exam')) {
      return ['Study schedule', 'Best books', 'Mock test strategy'];
    }
    
    return ['Tell me about careers', 'Find colleges near me', 'Scholarship options'];
  };

  const handleSuggestionClick = (suggestion: string) => {
    setInputValue(suggestion);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
      className="w-96 h-96"
    >
      <Card className="border-0 shadow-2xl h-full flex flex-col">
        <CardHeader className="pb-3 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-t-lg">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <div className="relative">
                <Bot className="w-6 h-6" />
                <Sparkles className="w-3 h-3 absolute -top-1 -right-1 text-yellow-300" />
              </div>
              <div>
                <CardTitle className="text-sm">MARGA AI Assistant</CardTitle>
                <p className="text-xs text-blue-100">Your career guidance companion</p>
              </div>
            </div>
            <Button 
              variant="ghost" 
              size="sm"
              onClick={onClose}
              className="text-white hover:bg-white/20 p-1 h-auto"
            >
              <X className="w-4 h-4" />
            </Button>
          </div>
        </CardHeader>

        <CardContent className="flex-1 flex flex-col p-0">
          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4 max-h-64">
            <AnimatePresence>
              {messages.map((message) => (
                <motion.div
                  key={message.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className={`flex ${message.type === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div className={`max-w-[80%] ${
                    message.type === 'user' 
                      ? 'bg-blue-500 text-white' 
                      : 'bg-gray-100 text-gray-800'
                  } rounded-lg p-3 text-sm`}>
                    <div className="flex items-start space-x-2">
                      {message.type === 'bot' && (
                        <Bot className="w-4 h-4 mt-0.5 text-blue-600" />
                      )}
                      <div className="flex-1">
                        <div className="whitespace-pre-line">{message.content}</div>
                        
                        {/* Suggestions */}
                        {message.suggestions && (
                          <div className="mt-2 space-y-1">
                            {message.suggestions.map((suggestion, idx) => (
                              <button
                                key={idx}
                                onClick={() => handleSuggestionClick(suggestion)}
                                className="block w-full text-left text-xs bg-white/20 hover:bg-white/30 rounded px-2 py-1 transition-colors"
                              >
                                {suggestion}
                              </button>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>

            {/* Typing indicator */}
            {isTyping && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="flex justify-start"
              >
                <div className="bg-gray-100 rounded-lg p-3 text-sm">
                  <div className="flex items-center space-x-2">
                    <Bot className="w-4 h-4 text-blue-600" />
                    <div className="flex space-x-1">
                      <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                      <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                      <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Input */}
          <div className="p-4 border-t">
            <div className="flex space-x-2">
              <Input
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="Ask me about careers, colleges, or exams..."
                className="flex-1 text-sm"
                disabled={isTyping}
              />
              <Button 
                onClick={handleSendMessage}
                size="sm"
                disabled={!inputValue.trim() || isTyping}
                className="bg-blue-500 hover:bg-blue-600"
              >
                <Send className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}