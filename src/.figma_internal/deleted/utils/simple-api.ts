import { toast } from 'sonner@2.0.3';

// Simple API for local storage operations
export const simpleAPI = {
  // Save/unsave colleges
  saveCollege: async (userId: string, collegeName: string) => {
    try {
      const stored = localStorage.getItem(`marga_profile_${userId}`);
      if (stored) {
        const profile = JSON.parse(stored);
        const savedColleges = profile.saved_colleges || [];
        const isAlreadySaved = savedColleges.includes(collegeName);
        
        if (isAlreadySaved) {
          profile.saved_colleges = savedColleges.filter((name: string) => name !== collegeName);
        } else {
          profile.saved_colleges = [...savedColleges, collegeName];
        }
        
        profile.updated_at = new Date().toISOString();
        localStorage.setItem(`marga_profile_${userId}`, JSON.stringify(profile));
        
        return {
          success: true,
          saved: !isAlreadySaved,
          savedColleges: profile.saved_colleges
        };
      }
      throw new Error('Profile not found');
    } catch (error) {
      throw new Error('Failed to save college');
    }
  },

  // Save/unsave courses
  saveCourse: async (userId: string, courseName: string) => {
    try {
      const stored = localStorage.getItem(`marga_profile_${userId}`);
      if (stored) {
        const profile = JSON.parse(stored);
        const savedCourses = profile.saved_courses || [];
        const isAlreadySaved = savedCourses.includes(courseName);
        
        if (isAlreadySaved) {
          profile.saved_courses = savedCourses.filter((name: string) => name !== courseName);
        } else {
          profile.saved_courses = [...savedCourses, courseName];
        }
        
        profile.updated_at = new Date().toISOString();
        localStorage.setItem(`marga_profile_${userId}`, JSON.stringify(profile));
        
        return {
          success: true,
          saved: !isAlreadySaved,
          savedCourses: profile.saved_courses
        };
      }
      throw new Error('Profile not found');
    } catch (error) {
      throw new Error('Failed to save course');
    }
  }
};

// Career and scholarship data with real URLs
export const careerData = {
  // Top colleges by field with real websites
  getCollegesByField: (field: string) => {
    const allColleges = [
      // Engineering
      { name: 'IIT Delhi', field: 'Engineering', location: 'Delhi', website: 'https://home.iitd.ac.in/', ranking: 1 },
      { name: 'IIT Bombay', field: 'Engineering', location: 'Mumbai', website: 'https://www.iitb.ac.in/', ranking: 2 },
      { name: 'IIT Madras', field: 'Engineering', location: 'Chennai', website: 'https://www.iitm.ac.in/', ranking: 3 },
      { name: 'IIT Kanpur', field: 'Engineering', location: 'Kanpur', website: 'https://www.iitk.ac.in/', ranking: 4 },
      { name: 'IIT Kharagpur', field: 'Engineering', location: 'Kharagpur', website: 'https://www.iitkgp.ac.in/', ranking: 5 },
      { name: 'NIT Trichy', field: 'Engineering', location: 'Trichy', website: 'https://www.nitt.edu/', ranking: 8 },
      { name: 'BITS Pilani', field: 'Engineering', location: 'Pilani', website: 'https://www.bits-pilani.ac.in/', ranking: 15 },

      // Medical
      { name: 'AIIMS Delhi', field: 'Medical', location: 'Delhi', website: 'https://www.aiims.edu/', ranking: 1 },
      { name: 'AIIMS Jodhpur', field: 'Medical', location: 'Jodhpur', website: 'https://www.aiimsjodhpur.edu.in/', ranking: 2 },
      { name: 'JIPMER Puducherry', field: 'Medical', location: 'Puducherry', website: 'https://www.jipmer.edu.in/', ranking: 3 },
      { name: 'CMC Vellore', field: 'Medical', location: 'Vellore', website: 'https://www.cmch-vellore.edu/', ranking: 4 },
      { name: 'KGMU Lucknow', field: 'Medical', location: 'Lucknow', website: 'https://www.kgmcindia.edu/', ranking: 5 },

      // Commerce & Management
      { name: 'SRCC Delhi', field: 'Commerce', location: 'Delhi', website: 'https://www.srcc.du.ac.in/', ranking: 1 },
      { name: 'LSR Delhi', field: 'Commerce', location: 'Delhi', website: 'https://www.lsr.edu.in/', ranking: 2 },
      { name: 'IIM Ahmedabad', field: 'Management', location: 'Ahmedabad', website: 'https://www.iima.ac.in/', ranking: 1 },
      { name: 'IIM Bangalore', field: 'Management', location: 'Bangalore', website: 'https://www.iimb.ac.in/', ranking: 2 },
      { name: 'IIM Calcutta', field: 'Management', location: 'Calcutta', website: 'https://www.iimcal.ac.in/', ranking: 3 },

      // Arts & Humanities
      { name: 'JNU Delhi', field: 'Arts', location: 'Delhi', website: 'https://www.jnu.ac.in/', ranking: 1 },
      { name: 'BHU Varanasi', field: 'Arts', location: 'Varanasi', website: 'https://www.bhu.ac.in/', ranking: 2 },
      { name: 'Jadavpur University', field: 'Arts', location: 'Kolkata', website: 'https://www.jaduniv.edu.in/', ranking: 3 },
    ];

    return allColleges.filter(college => college.field === field);
  },

  // Entrance exam details with real websites
  getExamDetails: (examName: string) => {
    const examData: { [key: string]: any } = {
      'JEE Main': {
        fullName: 'Joint Entrance Examination Main',
        website: 'https://jeemain.nta.nic.in/',
        mode: 'Online',
        duration: '3 hours',
        frequency: 'Twice a year',
        subjects: ['Physics', 'Chemistry', 'Mathematics'],
        difficulty: 'High',
        preparationTime: '2 years',
        syllabus: 'https://jeemain.nta.nic.in/syllabus/'
      },
      'JEE Advanced': {
        fullName: 'Joint Entrance Examination Advanced',
        website: 'https://jeeadv.ac.in/',
        mode: 'Online',
        duration: '6 hours (2 papers)',
        frequency: 'Once a year',
        subjects: ['Physics', 'Chemistry', 'Mathematics'],
        difficulty: 'Very High',
        preparationTime: '2-3 years',
        syllabus: 'https://jeeadv.ac.in/syllabus.php'
      },
      'NEET UG': {
        fullName: 'National Eligibility cum Entrance Test',
        website: 'https://neet.nta.nic.in/',
        mode: 'Offline (Pen & Paper)',
        duration: '3 hours 20 minutes',
        frequency: 'Once a year',
        subjects: ['Physics', 'Chemistry', 'Biology'],
        difficulty: 'High',
        preparationTime: '2 years',
        syllabus: 'https://neet.nta.nic.in/syllabus/'
      },
      'CAT': {
        fullName: 'Common Admission Test',
        website: 'https://iimcat.ac.in/',
        mode: 'Online',
        duration: '2 hours',
        frequency: 'Once a year',
        subjects: ['Verbal Ability', 'Data Interpretation', 'Quantitative Ability'],
        difficulty: 'High',
        preparationTime: '1-2 years',
        syllabus: 'https://iimcat.ac.in/per/g01/pub/756/ASM/WebPortal/1/index.html'
      },
      'CLAT': {
        fullName: 'Common Law Admission Test',
        website: 'https://consortiumofnlus.ac.in/',
        mode: 'Online',
        duration: '2 hours',
        frequency: 'Once a year',
        subjects: ['English', 'General Knowledge', 'Legal Reasoning', 'Logical Reasoning', 'Mathematics'],
        difficulty: 'High',
        preparationTime: '1-2 years',
        syllabus: 'https://consortiumofnlus.ac.in/clat-2024'
      }
    };

    return examData[examName] || {
      fullName: examName,
      website: 'https://www.nta.ac.in/',
      mode: 'Online',
      duration: '3 hours',
      frequency: 'Once a year',
      difficulty: 'High',
      preparationTime: '1-2 years'
    };
  },

  // Scholarship links - all real URLs
  getScholarshipLink: (scholarshipName: string) => {
    const scholarshipLinks: { [key: string]: string } = {
      'INSPIRE Awards': 'https://www.inspire-dst.gov.in/',
      'KVPY': 'https://kvpy.iisc.ac.in/',
      'NTSE': 'https://ncert.nic.in/national-talent-search-examination.php',
      'Merit-cum-Means': 'https://scholarships.gov.in/',
      'JEE Main Scholarship': 'https://jeemain.nta.nic.in/',
      'NEET Scholarship': 'https://neet.nta.nic.in/',
      'Aditya Birla Scholarship': 'https://www.adityabirlacapital.com/scholarship',
      'Post-Matric Scholarship': 'https://scholarships.gov.in/',
      'Pre-Matric Scholarship': 'https://scholarships.gov.in/',
      'Prime Minister Scholarship': 'https://ksb.gov.in/',
      'Central Sector Scholarship': 'https://scholarships.gov.in/',
      'State Merit Scholarship': 'https://scholarships.gov.in/'
    };

    return scholarshipLinks[scholarshipName] || 'https://scholarships.gov.in/';
  },

  // Newsletter subscription
  subscribeNewsletter: async (email: string) => {
    // Simulate API call
    return new Promise((resolve) => {
      setTimeout(() => {
        // Store in localStorage for demo
        const subscribers = JSON.parse(localStorage.getItem('marga_subscribers') || '[]');
        if (!subscribers.includes(email)) {
          subscribers.push(email);
          localStorage.setItem('marga_subscribers', JSON.stringify(subscribers));
        }
        resolve({ success: true });
      }, 1000);
    });
  }
};

export default simpleAPI;