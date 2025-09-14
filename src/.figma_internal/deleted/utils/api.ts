import { supabase } from './supabase/client';
import { projectId } from './supabase/info';

const API_BASE_URL = `https://${projectId}.supabase.co/functions/v1/make-server-a7fa52d9`;

// Get the current user's access token
const getAccessToken = async () => {
  const { data: { session } } = await supabase.auth.getSession();
  return session?.access_token;
};

// API call helper with authentication
const apiCall = async (endpoint: string, options: RequestInit = {}) => {
  const token = await getAccessToken();
  
  const response = await fetch(`${API_BASE_URL}${endpoint}`, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      'Authorization': token ? `Bearer ${token}` : '',
      ...options.headers,
    },
  });

  if (!response.ok) {
    const error = await response.json().catch(() => ({ error: 'Network error' }));
    throw new Error(error.error || `HTTP ${response.status}`);
  }

  return response.json();
};

// API functions
export const api = {
  // Health check
  health: () => apiCall('/health'),

  // Profile management
  getProfile: () => apiCall('/profile'),
  updateProfile: (updates: any) => apiCall('/update-profile', {
    method: 'POST',
    body: JSON.stringify(updates),
  }),

  // Save/unsave colleges
  saveCollege: (collegeName: string) => apiCall('/save-college', {
    method: 'POST',
    body: JSON.stringify({ collegeName }),
  }),

  // Save/unsave courses
  saveCourse: (courseName: string) => apiCall('/save-course', {
    method: 'POST',
    body: JSON.stringify({ courseName }),
  }),

  // Analytics
  getAnalytics: () => apiCall('/analytics'),
};

// Career and scholarship data
export const careerData = {
  // Top colleges by field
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

  // Entrance exam details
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
      }
    };

    return examData[examName] || null;
  },

  // Scholarship links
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
      'Pre-Matric Scholarship': 'https://scholarships.gov.in/'
    };

    return scholarshipLinks[scholarshipName] || 'https://scholarships.gov.in/';
  }
};

export default api;