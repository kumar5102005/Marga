import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ChevronDown, ChevronUp, HelpCircle, Search, BookOpen, GraduationCap, CreditCard } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Input } from './ui/input';
import { Badge } from './ui/badge';

interface FAQItem {
  id: string;
  question: string;
  answer: string;
  category: string;
  tags: string[];
}

export function FAQ() {
  const [searchTerm, setSearchTerm] = useState('');
  const [expandedItems, setExpandedItems] = useState<string[]>([]);
  const [selectedCategory, setSelectedCategory] = useState('all');

  const faqData: FAQItem[] = [
    {
      id: '1',
      question: 'How does MARGA help me choose the right career?',
      answer: 'MARGA uses AI-powered assessments to analyze your interests, strengths, and goals. We provide personalized career recommendations based on your Class 10/12 results, aptitude scores, and preferences. Our system considers market trends, salary prospects, and growth opportunities to suggest the best career paths for you.',
      category: 'general',
      tags: ['career', 'assessment', 'AI', 'personalization']
    },
    {
      id: '2',
      question: 'Which entrance exams should I prepare for after Class 12?',
      answer: 'The entrance exams depend on your chosen stream and career goals:\n\n• Engineering: JEE Main, JEE Advanced, State CETs\n• Medical: NEET UG, AIIMS, JIPMER\n• Management: CAT, XAT, CMAT, MAT\n• Law: CLAT, LSAT, AILET\n• Design: NIFT, NID, CEED\n• Architecture: NATA, JEE Main Paper 2\n\nWe provide detailed preparation guides and study plans for each exam.',
      category: 'exams',
      tags: ['entrance exams', 'JEE', 'NEET', 'CAT', 'preparation']
    },
    {
      id: '3',
      question: 'How can I find scholarships for my studies?',
      answer: 'MARGA provides comprehensive scholarship information:\n\n• Government scholarships (NSP, Merit-cum-Means, INSPIRE)\n• Private scholarships (Aditya Birla, Tata Trusts, etc.)\n• Institution-specific scholarships\n• Merit and need-based scholarships\n• State government schemes\n\nWe help you with eligibility criteria, application deadlines, and required documents. Our platform also sends reminders for scholarship applications.',
      category: 'scholarships',
      tags: ['scholarships', 'financial aid', 'government', 'private', 'application']
    },
    {
      id: '4',
      question: 'What are the best colleges for engineering in India?',
      answer: 'Top engineering colleges in India include:\n\n**IITs**: Delhi, Bombay, Madras, Kanpur, Kharagpur\n**NITs**: Trichy, Warangal, Surathkal, Calicut\n**IIITs**: Hyderabad, Bangalore, Delhi\n**Private**: BITS Pilani, VIT, SRM, Manipal\n\nWe provide detailed information about fees, placements, cutoffs, and admission processes for each college. Our location-based search helps you find colleges near your area.',
      category: 'colleges',
      tags: ['engineering', 'IIT', 'NIT', 'colleges', 'admission']
    },
    {
      id: '5',
      question: 'Can I change my stream after Class 10?',
      answer: 'Yes, you can choose any stream after Class 10 based on your interests and career goals. However, consider:\n\n• **Science**: Required for engineering, medical, research careers\n• **Commerce**: Best for business, finance, CA, MBA\n• **Arts**: Great for law, journalism, design, social work\n\nYour Class 10 marks may affect admission to certain schools or boards. We help you evaluate options based on your goals and guide you through the decision-making process.',
      category: 'general',
      tags: ['stream selection', 'Class 10', 'career change', 'subjects']
    },
    {
      id: '6',
      question: 'How accurate are MARGA\'s career recommendations?',
      answer: 'Our recommendations are based on scientific assessment methods and real-world data:\n\n• Validated psychometric tests\n• Market research and industry trends\n• Alumni feedback and success stories\n• Continuous AI model improvements\n\nWhile our recommendations are highly accurate, final career decisions should consider personal passion, family circumstances, and market conditions. We provide guidance, but the choice is ultimately yours.',
      category: 'general',
      tags: ['accuracy', 'assessment', 'recommendations', 'career guidance']
    },
    {
      id: '7',
      question: 'What is the difference between JEE Main and JEE Advanced?',
      answer: 'JEE Main and JEE Advanced serve different purposes:\n\n**JEE Main:**\n• Gateway to NITs, IIITs, and other CFTIs\n• Conducted twice a year\n• Relatively easier than JEE Advanced\n• Required for JEE Advanced eligibility\n\n**JEE Advanced:**\n• Entry to IITs only\n• Conducted once a year\n• Only top 2.5 lakh JEE Main qualifiers can appear\n• More challenging and comprehensive\n\nBoth exams require strong preparation in Physics, Chemistry, and Mathematics.',
      category: 'exams',
      tags: ['JEE Main', 'JEE Advanced', 'IIT', 'NIT', 'entrance exams']
    },
    {
      id: '8',
      question: 'How do I prepare for NEET while in Class 12?',
      answer: 'NEET preparation strategy for Class 12 students:\n\n**Study Plan:**\n• 6-8 hours daily (including school)\n• Equal focus on Physics, Chemistry, Biology\n• NCERT books are most important\n• Regular practice of previous years\' papers\n\n**Time Management:**\n• Balance board exams and NEET prep\n• Start early (Class 11 is ideal)\n• Take regular mock tests\n• Focus on concepts, not cramming\n\n**Resources:**\n• NCERT textbooks (primary)\n• Reference books for advanced problems\n• Online mock tests and practice\n• Coaching institutes (optional)',
      category: 'exams',
      tags: ['NEET', 'medical', 'preparation', 'Class 12', 'NCERT']
    }
  ];

  const categories = [
    { id: 'all', name: 'All Topics', icon: HelpCircle },
    { id: 'general', name: 'General', icon: BookOpen },
    { id: 'exams', name: 'Entrance Exams', icon: GraduationCap },
    { id: 'colleges', name: 'Colleges', icon: GraduationCap },
    { id: 'scholarships', name: 'Scholarships', icon: CreditCard }
  ];

  const filteredFAQs = faqData.filter(faq => {
    const matchesSearch = faq.question.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         faq.answer.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         faq.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesCategory = selectedCategory === 'all' || faq.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const toggleExpanded = (id: string) => {
    setExpandedItems(prev => 
      prev.includes(id) 
        ? prev.filter(item => item !== id)
        : [...prev, id]
    );
  };

  return (
    <div className="min-h-screen p-4 pt-20">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent mb-4">
            Frequently Asked Questions
          </h1>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Find answers to common questions about career guidance, entrance exams, colleges, and scholarships.
          </p>
        </motion.div>

        {/* Search and Filters */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="mb-8"
        >
          {/* Search */}
          <div className="relative mb-6">
            <Search className="w-5 h-5 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
            <Input
              type="text"
              placeholder="Search for questions, answers, or topics..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>

          {/* Category Filters */}
          <div className="flex flex-wrap gap-2">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
                className={`flex items-center space-x-2 px-4 py-2 rounded-full transition-colors ${
                  selectedCategory === category.id
                    ? 'bg-purple-600 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                <category.icon className="w-4 h-4" />
                <span>{category.name}</span>
              </button>
            ))}
          </div>
        </motion.div>

        {/* FAQ Items */}
        <div className="space-y-4">
          {filteredFAQs.map((faq, index) => (
            <motion.div
              key={faq.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <Card className="border-0 shadow-lg hover:shadow-xl transition-shadow">
                <CardHeader 
                  className="cursor-pointer"
                  onClick={() => toggleExpanded(faq.id)}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex-1">
                      <CardTitle className="text-lg text-left">{faq.question}</CardTitle>
                      <div className="flex items-center space-x-2 mt-2">
                        <Badge variant="outline" className="text-xs">
                          {categories.find(c => c.id === faq.category)?.name}
                        </Badge>
                        {faq.tags.slice(0, 2).map((tag, idx) => (
                          <Badge key={idx} variant="secondary" className="text-xs">
                            {tag}
                          </Badge>
                        ))}
                      </div>
                    </div>
                    <motion.div
                      animate={{ rotate: expandedItems.includes(faq.id) ? 180 : 0 }}
                      transition={{ duration: 0.2 }}
                    >
                      <ChevronDown className="w-5 h-5 text-gray-500" />
                    </motion.div>
                  </div>
                </CardHeader>

                {expandedItems.includes(faq.id) && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <CardContent className="pt-0">
                      <div className="prose prose-sm max-w-none">
                        <p className="text-gray-700 whitespace-pre-line">{faq.answer}</p>
                      </div>
                    </CardContent>
                  </motion.div>
                )}
              </Card>
            </motion.div>
          ))}
        </div>

        {/* No Results */}
        {filteredFAQs.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-12"
          >
            <HelpCircle className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-gray-600 mb-2">No questions found</h3>
            <p className="text-gray-500">
              Try adjusting your search terms or browse different categories.
            </p>
          </motion.div>
        )}

        {/* Contact Support */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-12 p-6 bg-gradient-to-r from-purple-900/10 to-pink-900/10 rounded-2xl text-center"
        >
          <h3 className="text-xl font-semibold mb-2">Still have questions?</h3>
          <p className="text-gray-600 mb-4">
            Our support team is here to help you with any queries about career guidance and education.
          </p>
          <button
            onClick={() => window.open('mailto:support@marga.in?subject=FAQ Support Request', '_blank')}
            className="bg-gradient-to-r from-purple-600 to-pink-600 text-white px-6 py-2 rounded-lg hover:from-purple-700 hover:to-pink-700 transition-colors"
          >
            Contact Support
          </button>
        </motion.div>
      </div>
    </div>
  );
}