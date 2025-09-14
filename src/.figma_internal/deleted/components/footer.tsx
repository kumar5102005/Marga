import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
  Mail, Phone, MapPin, Facebook, Twitter, Instagram, Linkedin,
  BookOpen, Users, TrendingUp, GraduationCap, Heart, ExternalLink
} from 'lucide-react';
import { careerData } from '../utils/simple-api';
import { toast } from 'sonner@2.0.3';

export function Footer() {
  const currentYear = new Date().getFullYear();
  const [email, setEmail] = useState('');
  const [subscribing, setSubscribing] = useState(false);

  const quickLinks = [
    { name: 'Aptitude Quiz', href: '#quiz', icon: BookOpen },
    { name: 'Career Paths', href: '#careers', icon: TrendingUp },
    { name: 'College Finder', href: '#colleges', icon: GraduationCap },
    { name: 'Community', href: '#community', icon: Users }
  ];

  const supportLinks = [
    { name: 'Help Center', href: '#help' },
    { name: 'Contact Us', href: '#contact' },
    { name: 'FAQ', href: '#faq' },
    { name: 'Student Support', href: '#support' },
    { name: 'Parent Resources', href: '#parents' }
  ];

  const legalLinks = [
    { name: 'Privacy Policy', href: '#privacy' },
    { name: 'Terms of Service', href: '#terms' },
    { name: 'Cookie Policy', href: '#cookies' },
    { name: 'Data Protection', href: '#data' }
  ];

  const careerCategories = [
    { name: 'Engineering & Technology', href: '#engineering' },
    { name: 'Medical & Healthcare', href: '#medical' },
    { name: 'Business & Finance', href: '#business' },
    { name: 'Arts & Design', href: '#arts' },
    { name: 'Science & Research', href: '#science' }
  ];

  const socialLinks = [
    { name: 'Facebook', icon: Facebook, href: '#facebook', color: 'hover:text-blue-600' },
    { name: 'Twitter', icon: Twitter, href: '#twitter', color: 'hover:text-sky-500' },
    { name: 'Instagram', icon: Instagram, href: '#instagram', color: 'hover:text-pink-600' },
    { name: 'LinkedIn', icon: Linkedin, href: '#linkedin', color: 'hover:text-blue-700' }
  ];

  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Footer Content */}
        <div className="py-16">
          <div className="grid lg:grid-cols-5 md:grid-cols-3 gap-8">
            {/* Brand Section */}
            <div className="lg:col-span-2">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
              >
                <div className="flex items-center space-x-2 mb-4">
                  <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-pink-500 rounded-lg flex items-center justify-center">
                    <span className="text-white font-bold">M</span>
                  </div>
                  <span className="text-2xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                    MARGA
                  </span>
                </div>
                <p className="text-gray-300 mb-6 max-w-md">
                  Empowering students to make informed career decisions through AI-powered guidance, 
                  personalized recommendations, and comprehensive educational resources.
                </p>
                
                {/* Contact Info */}
                <div className="space-y-3">
                  <button 
                    onClick={() => window.open('mailto:support@marga.in', '_blank')}
                    className="flex items-center space-x-3 text-gray-300 hover:text-purple-400 transition-colors"
                  >
                    <Mail className="w-4 h-4 text-purple-400" />
                    <span className="text-sm">support@marga.in</span>
                  </button>
                  <button 
                    onClick={() => window.open('tel:+919876543210', '_blank')}
                    className="flex items-center space-x-3 text-gray-300 hover:text-purple-400 transition-colors"
                  >
                    <Phone className="w-4 h-4 text-purple-400" />
                    <span className="text-sm">+91 9876543210</span>
                  </button>
                  <button 
                    onClick={() => window.open('https://maps.google.com/?q=Bangalore,Karnataka,India', '_blank')}
                    className="flex items-center space-x-3 text-gray-300 hover:text-purple-400 transition-colors"
                  >
                    <MapPin className="w-4 h-4 text-purple-400" />
                    <span className="text-sm">Bangalore, Karnataka, India</span>
                  </button>
                </div>
              </motion.div>
            </div>

            {/* Quick Links */}
            <div>
              <h3 className="font-semibold text-lg mb-4 text-white">Quick Access</h3>
              <ul className="space-y-3">
                {quickLinks.map((link, index) => (
                  <motion.li
                    key={link.name}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                  >
                    <button 
                      onClick={() => {
                        // Navigate to respective sections
                        const sectionMap: { [key: string]: string } = {
                          'Aptitude Quiz': 'quiz',
                          'Career Paths': 'career-paths',
                          'College Finder': 'recommendations',
                          'Community': 'notifications'
                        };
                        const targetPage = sectionMap[link.name];
                        if (targetPage) {
                          // This would need to be passed down as a prop
                          window.dispatchEvent(new CustomEvent('navigate', { detail: targetPage }));
                        }
                      }}
                      className="flex items-center space-x-2 text-gray-300 hover:text-purple-400 transition-colors text-sm"
                    >
                      <link.icon className="w-4 h-4" />
                      <span>{link.name}</span>
                    </button>
                  </motion.li>
                ))}
              </ul>
            </div>

            {/* Career Categories */}
            <div>
              <h3 className="font-semibold text-lg mb-4 text-white">Career Fields</h3>
              <ul className="space-y-3">
                {careerCategories.map((category, index) => (
                  <motion.li
                    key={category.name}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                  >
                    <button 
                      onClick={() => {
                        // Navigate to career paths with filter
                        window.dispatchEvent(new CustomEvent('navigate', { 
                          detail: { page: 'career-paths', filter: category.name } 
                        }));
                      }}
                      className="text-gray-300 hover:text-purple-400 transition-colors text-sm flex items-center space-x-1"
                    >
                      <span>{category.name}</span>
                      <ExternalLink className="w-3 h-3 opacity-50" />
                    </button>
                  </motion.li>
                ))}
              </ul>
            </div>

            {/* Support Links */}
            <div>
              <h3 className="font-semibold text-lg mb-4 text-white">Support</h3>
              <ul className="space-y-3">
                {supportLinks.map((link, index) => (
                  <motion.li
                    key={link.name}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                  >
                    <button 
                      onClick={() => {
                        // Handle support links
                        const supportActions: { [key: string]: () => void } = {
                          'Help Center': () => window.open('mailto:support@marga.in?subject=Help Request', '_blank'),
                          'Contact Us': () => window.open('mailto:support@marga.in?subject=Contact Inquiry', '_blank'),
                          'FAQ': () => window.dispatchEvent(new CustomEvent('navigate', { detail: 'faq' })),
                          'Student Support': () => window.open('mailto:support@marga.in?subject=Student Support', '_blank'),
                          'Parent Resources': () => window.dispatchEvent(new CustomEvent('navigate', { detail: 'parent-resources' }))
                        };
                        const action = supportActions[link.name];
                        if (action) action();
                      }}
                      className="text-gray-300 hover:text-purple-400 transition-colors text-sm"
                    >
                      {link.name}
                    </button>
                  </motion.li>
                ))}
              </ul>
            </div>
          </div>

          {/* Newsletter Signup */}
          <div className="mt-12 pt-8 border-t border-gray-800">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="bg-gradient-to-r from-purple-900/50 to-pink-900/50 rounded-2xl p-6"
            >
              <div className="text-center">
                <h3 className="text-xl font-semibold mb-2">Stay Updated</h3>
                <p className="text-gray-300 mb-4">
                  Get the latest career guidance, scholarship updates, and educational news
                </p>
                <form 
                  onSubmit={async (e) => {
                    e.preventDefault();
                    if (!email) {
                      toast.error('Please enter your email address');
                      return;
                    }

                    try {
                      setSubscribing(true);
                      await careerData.subscribeNewsletter(email);
                      toast.success('Thank you for subscribing to MARGA newsletter!');
                      setEmail('');
                    } catch (error) {
                      toast.error('Failed to subscribe. Please try again.');
                    } finally {
                      setSubscribing(false);
                    }
                  }}
                  className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto"
                >
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email"
                    required
                    className="flex-1 px-4 py-2 rounded-lg bg-white/10 border border-white/20 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-400"
                  />
                  <button 
                    type="submit"
                    disabled={subscribing}
                    className="px-6 py-2 bg-gradient-to-r from-purple-500 to-pink-500 rounded-lg font-medium hover:from-purple-600 hover:to-pink-600 transition-colors disabled:opacity-50"
                  >
                    {subscribing ? 'Subscribing...' : 'Subscribe'}
                  </button>
                </form>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Bottom Footer */}
        <div className="py-6 border-t border-gray-800">
          <div className="flex flex-col lg:flex-row items-center justify-between space-y-4 lg:space-y-0">
            {/* Copyright */}
            <div className="text-center lg:text-left">
              <p className="text-gray-400 text-sm">
                © {currentYear} MARGA. Made with{' '}
                <Heart className="w-4 h-4 inline text-red-500 fill-current" />{' '}
                for students in India
              </p>
            </div>

            {/* Social Links */}
            <div className="flex items-center space-x-4">
              {socialLinks.map((social) => (
                <motion.button
                  key={social.name}
                  onClick={() => {
                    const socialUrls: { [key: string]: string } = {
                      'Facebook': 'https://facebook.com/marga.education',
                      'Twitter': 'https://twitter.com/marga_education',
                      'Instagram': 'https://instagram.com/marga.education',
                      'LinkedIn': 'https://linkedin.com/company/marga-education'
                    };
                    const url = socialUrls[social.name];
                    if (url) {
                      window.open(url, '_blank');
                    }
                  }}
                  className={`text-gray-400 ${social.color} transition-colors`}
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  title={social.name}
                >
                  <social.icon className="w-5 h-5" />
                </motion.button>
              ))}
            </div>

            {/* Legal Links */}
            <div className="flex flex-wrap items-center gap-4 text-sm">
              {legalLinks.map((link, index) => (
                <React.Fragment key={link.name}>
                  <button 
                    onClick={() => {
                      // Handle legal links
                      const legalActions: { [key: string]: () => void } = {
                        'Privacy Policy': () => window.open('/privacy-policy.html', '_blank'),
                        'Terms of Service': () => window.open('/terms-of-service.html', '_blank'),
                        'Cookie Policy': () => window.open('/cookie-policy.html', '_blank'),
                        'Data Protection': () => window.open('/data-protection.html', '_blank')
                      };
                      const action = legalActions[link.name];
                      if (action) {
                        action();
                      } else {
                        // Fallback: show modal or toast
                        window.dispatchEvent(new CustomEvent('show-legal', { detail: link.name }));
                      }
                    }}
                    className="text-gray-400 hover:text-purple-400 transition-colors"
                  >
                    {link.name}
                  </button>
                  {index < legalLinks.length - 1 && (
                    <span className="text-gray-600">•</span>
                  )}
                </React.Fragment>
              ))}
            </div>
          </div>
        </div>

        {/* Back to Top */}
        <motion.button
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="fixed bottom-8 right-8 bg-gradient-to-r from-purple-500 to-pink-500 text-white p-3 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 z-50"
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
          initial={{ opacity: 0, y: 100 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
        >
          <TrendingUp className="w-5 h-5 rotate-90" />
        </motion.button>
      </div>
    </footer>
  );
}