import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

import { Homepage } from './components/homepage';
import { Dashboard } from './components/dashboard';
import { GettingStarted } from './components/getting-started';
import { AptitudeQuiz } from './components/aptitude-quiz';
import { GoalsInput } from './components/goals-input';
import { Recommendations } from './components/recommendations';
import { CareerPaths } from './components/career-paths';
import { CareerDetails } from './components/career-details';
import { Profile } from './components/profile';
import { Notifications } from './components/notifications';
import { Navigation } from './components/navigation';
import { Footer } from './components/footer';

export type UserData = {
  id: string;
  name: string;
  email: string;
  class: '10' | '12';
  location?: {
    state: string;
    city: string;
  };
  quizResults?: {
    interests: string[];
    strengths: string[];
    scores: Record<string, number>;
  };
  goals?: {
    primaryGoal: string;
    specificCareers: string[];
    studyPreferences: string[];
  };
  savedCourses: string[];
  savedColleges: string[];
};

export type Career = {
  id: string;
  title: string;
  description: string;
  requiredStreams: string[];
  entranceExams: string[];
  colleges: string[];
  averageSalary: string;
  growthRate: string;
  relatedCareers: string[];
};

export default function App() {
  const [currentPage, setCurrentPage] = useState('home');
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userData, setUserData] = useState<UserData | null>(null);
  const [selectedCareer, setSelectedCareer] = useState<Career | null>(null);

  const handleLogin = (name: string, email: string, studentClass: '10' | '12') => {
    const newUser: UserData = {
      id: Math.random().toString(36).substr(2, 9),
      name,
      email,
      class: studentClass,
      savedCourses: [],
      savedColleges: []
    };
    setUserData(newUser);
    setIsLoggedIn(true);
    setCurrentPage('dashboard');
  };

  const updateUserData = (updates: Partial<UserData>) => {
    if (userData) {
      setUserData({ ...userData, ...updates });
    }
  };

  const handleLogout = () => {
    setUserData(null);
    setIsLoggedIn(false);
    setCurrentPage('home');
    setSelectedCareer(null);
  };

  const renderCurrentPage = () => {
    if (!isLoggedIn) {
      return <Homepage onLogin={handleLogin} />;
    }

    switch (currentPage) {
      case 'dashboard':
        return <Dashboard userData={userData!} onNavigate={setCurrentPage} />;
      case 'getting-started':
        return <GettingStarted userData={userData!} onNavigate={setCurrentPage} onComplete={() => setCurrentPage('dashboard')} />;
      case 'quiz':
        return <AptitudeQuiz userData={userData!} onComplete={(results) => {
          updateUserData({ quizResults: results });
          setCurrentPage('goals');
        }} />;
      case 'goals':
        return <GoalsInput userData={userData!} onComplete={(data) => {
          const { location, ...goals } = data;
          updateUserData({ goals, location });
          setCurrentPage('dashboard');
        }} />;
      case 'recommendations':
        return <Recommendations userData={userData!} onViewCareerPaths={() => setCurrentPage('career-paths')} />;
      case 'career-paths':
        return <CareerPaths userData={userData!} onSelectCareer={(career) => {
          setSelectedCareer(career);
          setCurrentPage('career-details');
        }} />;
      case 'career-details':
        return <CareerDetails career={selectedCareer!} userData={userData!} onBack={() => setCurrentPage('career-paths')} onUpdateUser={updateUserData} />;
      case 'profile':
        return <Profile userData={userData!} onUpdateUser={updateUserData} />;
      case 'notifications':
        return <Notifications userData={userData!} />;
      default:
        return <Dashboard userData={userData!} onNavigate={setCurrentPage} />;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50">
      {isLoggedIn && (
        <Navigation 
          currentPage={currentPage} 
          onNavigate={setCurrentPage}
          userData={userData!}
          onLogout={handleLogout}
        />
      )}
      
      <AnimatePresence mode="wait">
        <motion.div
          key={currentPage}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.3 }}
          className="w-full"
        >
          {renderCurrentPage()}
        </motion.div>
      </AnimatePresence>
      
      <Footer />
    </div>
  );
}