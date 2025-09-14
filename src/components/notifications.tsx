import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Bell, Award, Calendar, BookOpen, DollarSign, TrendingUp, 
  Clock, AlertCircle, CheckCircle, Info, ExternalLink, X
} from 'lucide-react';
import { Button } from './ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { UserData } from '../App';

interface NotificationsProps {
  userData: UserData;
}

interface Notification {
  id: string;
  type: 'scholarship' | 'deadline' | 'resource' | 'achievement' | 'recommendation';
  title: string;
  message: string;
  timestamp: string;
  isRead: boolean;
  priority: 'high' | 'medium' | 'low';
  actionUrl?: string;
  actionText?: string;
}

const mockNotifications: Notification[] = [
  {
    id: '1',
    type: 'scholarship',
    title: 'New Scholarship Opportunity',
    message: 'INSPIRE Scholarship for Science Students - Apply now for ₹80,000/year. Deadline: July 31, 2024',
    timestamp: '2 hours ago',
    isRead: false,
    priority: 'high',
    actionUrl: '#',
    actionText: 'Apply Now'
  },
  {
    id: '2',
    type: 'deadline',
    title: 'Application Deadline Reminder',
    message: 'JEE Main registration closes in 5 days. Don\'t miss the opportunity to apply.',
    timestamp: '4 hours ago',
    isRead: false,
    priority: 'high',
    actionUrl: '#',
    actionText: 'Register'
  },
  {
    id: '3',
    type: 'resource',
    title: 'New Study Material Available',
    message: 'Free preparation guide for NEET 2024 is now available. Download your copy today.',
    timestamp: '1 day ago',
    isRead: true,
    priority: 'medium',
    actionUrl: '#',
    actionText: 'Download'
  },
  {
    id: '4',
    type: 'achievement',
    title: 'Congratulations! Quiz Completed',
    message: 'You\'ve successfully completed your aptitude assessment. Check your personalized recommendations.',
    timestamp: '2 days ago',
    isRead: true,
    priority: 'low',
    actionUrl: '#',
    actionText: 'View Results'
  },
  {
    id: '5',
    type: 'recommendation',
    title: 'New Career Path Match',
    message: 'Based on your profile, Data Science could be a great fit. Explore this 95% match career.',
    timestamp: '3 days ago',
    isRead: false,
    priority: 'medium',
    actionUrl: '#',
    actionText: 'Explore'
  },
  {
    id: '6',
    type: 'scholarship',
    title: 'Merit Scholarship Alert',
    message: 'Students with 85%+ in Class 12 are eligible for Merit-cum-Means Scholarship.',
    timestamp: '5 days ago',
    isRead: true,
    priority: 'medium',
    actionUrl: '#',
    actionText: 'Check Eligibility'
  },
  {
    id: '7',
    type: 'deadline',
    title: 'College Application Season',
    message: 'Many top colleges have started their admission process. Start applying to secure your seat.',
    timestamp: '1 week ago',
    isRead: true,
    priority: 'high',
    actionUrl: '#',
    actionText: 'View Colleges'
  },
  {
    id: '8',
    type: 'resource',
    title: 'Career Webinar Invitation',
    message: 'Join our free webinar "Future of Technology Careers" on Saturday, 2 PM.',
    timestamp: '1 week ago',
    isRead: false,
    priority: 'low',
    actionUrl: '#',
    actionText: 'Register'
  }
];

const getNotificationIcon = (type: string) => {
  switch (type) {
    case 'scholarship': return DollarSign;
    case 'deadline': return Clock;
    case 'resource': return BookOpen;
    case 'achievement': return Award;
    case 'recommendation': return TrendingUp;
    default: return Bell;
  }
};

const getNotificationColor = (type: string, priority: string) => {
  if (priority === 'high') return 'from-red-500 to-orange-500';
  
  switch (type) {
    case 'scholarship': return 'from-green-500 to-emerald-500';
    case 'deadline': return 'from-orange-500 to-red-500';
    case 'resource': return 'from-blue-500 to-cyan-500';
    case 'achievement': return 'from-yellow-500 to-orange-500';
    case 'recommendation': return 'from-purple-500 to-pink-500';
    default: return 'from-gray-500 to-gray-600';
  }
};

export function Notifications({ userData }: NotificationsProps) {
  const [notifications, setNotifications] = useState<Notification[]>(mockNotifications);
  const [filter, setFilter] = useState<'all' | 'unread' | 'scholarships' | 'deadlines' | 'resources'>('all');

  const markAsRead = (id: string) => {
    setNotifications(prev => 
      prev.map(notif => 
        notif.id === id ? { ...notif, isRead: true } : notif
      )
    );
  };

  const deleteNotification = (id: string) => {
    setNotifications(prev => prev.filter(notif => notif.id !== id));
  };

  const markAllAsRead = () => {
    setNotifications(prev => 
      prev.map(notif => ({ ...notif, isRead: true }))
    );
  };

  const getFilteredNotifications = () => {
    switch (filter) {
      case 'unread':
        return notifications.filter(n => !n.isRead);
      case 'scholarships':
        return notifications.filter(n => n.type === 'scholarship');
      case 'deadlines':
        return notifications.filter(n => n.type === 'deadline');
      case 'resources':
        return notifications.filter(n => n.type === 'resource');
      default:
        return notifications;
    }
  };

  const unreadCount = notifications.filter(n => !n.isRead).length;
  const filteredNotifications = getFilteredNotifications();

  return (
    <div className="min-h-screen p-4 pt-20">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent mb-2">
              Notifications
            </h1>
            <p className="text-gray-600">
              Stay updated with scholarships, deadlines, and career opportunities
            </p>
          </div>
          
          <div className="flex items-center space-x-3">
            {unreadCount > 0 && (
              <Button variant="outline" onClick={markAllAsRead}>
                Mark all as read
              </Button>
            )}
            <div className="relative">
              <Bell className="w-6 h-6 text-gray-600" />
              {unreadCount > 0 && (
                <span className="absolute -top-2 -right-2 w-5 h-5 bg-red-500 text-white text-xs rounded-full flex items-center justify-center">
                  {unreadCount}
                </span>
              )}
            </div>
          </div>
        </div>

        {/* Filter Tabs */}
        <Tabs value={filter} onValueChange={(value) => setFilter(value as any)} className="mb-6">
          <TabsList className="grid grid-cols-5 w-full max-w-2xl">
            <TabsTrigger value="all">All ({notifications.length})</TabsTrigger>
            <TabsTrigger value="unread">Unread ({unreadCount})</TabsTrigger>
            <TabsTrigger value="scholarships">Scholarships</TabsTrigger>
            <TabsTrigger value="deadlines">Deadlines</TabsTrigger>
            <TabsTrigger value="resources">Resources</TabsTrigger>
          </TabsList>
        </Tabs>

        {/* Notifications List */}
        <div className="space-y-4">
          <AnimatePresence>
            {filteredNotifications.map((notification, index) => {
              const Icon = getNotificationIcon(notification.type);
              const gradientColor = getNotificationColor(notification.type, notification.priority);
              
              return (
                <motion.div
                  key={notification.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, x: -100 }}
                  transition={{ duration: 0.3, delay: index * 0.05 }}
                  layout
                >
                  <Card className={`border-0 shadow-lg cursor-pointer transition-all duration-300 bg-white/80 backdrop-blur-sm ${
                    !notification.isRead 
                      ? 'ring-2 ring-blue-500 ring-opacity-30 hover:ring-opacity-50' 
                      : 'hover:shadow-xl'
                  }`}>
                    <CardContent className="p-6">
                      <div className="flex items-start space-x-4">
                        {/* Icon */}
                        <div className={`w-12 h-12 rounded-lg bg-gradient-to-r ${gradientColor} flex items-center justify-center flex-shrink-0`}>
                          <Icon className="w-6 h-6 text-white" />
                        </div>
                        
                        {/* Content */}
                        <div className="flex-1 min-w-0">
                          <div className="flex items-start justify-between">
                            <div className="flex-1">
                              <div className="flex items-center space-x-2 mb-2">
                                <h3 className={`font-semibold ${!notification.isRead ? 'text-gray-900' : 'text-gray-700'}`}>
                                  {notification.title}
                                </h3>
                                {!notification.isRead && (
                                  <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                                )}
                                <Badge 
                                  variant={notification.priority === 'high' ? 'destructive' : notification.priority === 'medium' ? 'default' : 'secondary'}
                                  className="text-xs"
                                >
                                  {notification.priority}
                                </Badge>
                              </div>
                              <p className={`text-sm mb-3 ${!notification.isRead ? 'text-gray-600' : 'text-gray-500'}`}>
                                {notification.message}
                              </p>
                              <div className="flex items-center justify-between">
                                <span className="text-xs text-gray-400">{notification.timestamp}</span>
                                <div className="flex items-center space-x-2">
                                  {notification.actionUrl && (
                                    <Button size="sm" variant="outline">
                                      <ExternalLink className="w-3 h-3 mr-1" />
                                      {notification.actionText}
                                    </Button>
                                  )}
                                  {!notification.isRead && (
                                    <Button 
                                      size="sm" 
                                      variant="ghost"
                                      onClick={() => markAsRead(notification.id)}
                                    >
                                      <CheckCircle className="w-4 h-4 mr-1" />
                                      Mark as read
                                    </Button>
                                  )}
                                </div>
                              </div>
                            </div>
                            
                            {/* Close Button */}
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => deleteNotification(notification.id)}
                              className="ml-2 flex-shrink-0"
                            >
                              <X className="w-4 h-4" />
                            </Button>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>

        {/* Empty State */}
        {filteredNotifications.length === 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center py-16"
          >
            <Bell className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-gray-600 mb-2">No notifications found</h3>
            <p className="text-gray-500">
              {filter === 'unread' 
                ? "You're all caught up! No unread notifications."
                : `No ${filter === 'all' ? '' : filter} notifications at the moment.`
              }
            </p>
          </motion.div>
        )}

        {/* Quick Actions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="mt-12"
        >
          <Card className="border-0 shadow-xl bg-gradient-to-r from-purple-600 to-pink-600 text-white">
            <CardContent className="p-8 text-center">
              <h3 className="text-2xl font-bold mb-4">Stay Ahead of Opportunities</h3>
              <p className="text-purple-100 mb-6 max-w-2xl mx-auto">
                Enable push notifications to never miss important scholarships, deadlines, 
                or career opportunities tailored for you.
              </p>
              <div className="flex flex-wrap justify-center gap-4">
                <Button className="bg-white text-purple-600 hover:bg-gray-100">
                  <Bell className="w-4 h-4 mr-2" />
                  Enable Notifications
                </Button>
                <Button variant="outline" className="border-white text-white hover:bg-white/10">
                  <Info className="w-4 h-4 mr-2" />
                  Notification Settings
                </Button>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}