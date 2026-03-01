export type ModerationStatus = 'Pending' | 'Approved' | 'Rejected' | 'Draft';

export interface Instructor {
  id: string;
  name: string;
  avatar?: string;
}

export interface CourseModule {
  id: string;
  title: string;
  lessons: {
    id: string;
    title: string;
    duration: string;
    isPreviewable?: boolean;
    isPlaying?: boolean;
    type: 'video' | 'document' | 'quiz';
  }[];
}

export interface ReviewAction {
  id: string;
  action: string;
  user: string;
  date: string;
  time: string;
}

export interface ModerationCourse {
  id: string;
  title: string;
  instructor: Instructor;
  category: string;
  submittedAt: string;
  submittedTime: string;
  status: ModerationStatus;
  thumbnail: string;
  sectionsCount: number;
  duration: string;
  description: string;
  level: 'Beginner' | 'Intermediate' | 'Advanced' | 'All Levels';
  language: string;
  lastUpdated: string;
  totalStudents?: number;
  videoUrl?: string;
  objectives?: string[];
  requirements?: string[];
  modules: CourseModule[];
  history: ReviewAction[];
}

export const mockCourses: ModerationCourse[] = [
  {
    id: '1',
    title: 'Advanced React Patterns 2024',
    instructor: {
      id: 'inst1',
      name: 'Dr. Selamawit T.',
    },
    category: 'TECHNOLOGY',
    submittedAt: 'Oct 12, 2023',
    submittedTime: '10:45 AM',
    status: 'Pending',
    thumbnail: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=800&auto=format&fit=crop&q=60',
    sectionsCount: 12,
    duration: '4.5 Hours',
    description: 'Master advanced React patterns and best practices for building scalable applications.',
    level: 'Advanced',
    language: 'English',
    lastUpdated: 'Oct 12, 2023',
    modules: [
      {
        id: 'm1',
        title: 'Module 1: High Order Components',
        lessons: [
          { id: 'l1', title: '1.1 Introduction to HOCs', duration: '10m', isPreviewable: true, type: 'video' },
          { id: 'l2', title: '1.2 Practical HOC Example', duration: '15m', type: 'video' },
        ]
      }
    ],
    history: [
      { id: 'h1', action: 'Course Submitted', user: 'Dr. Selamawit T.', date: 'Oct 12, 2023', time: '10:45 AM' }
    ]
  },
  {
    id: '2',
    title: 'Ethiopian Tax Law Mastery',
    instructor: {
      id: 'inst2',
      name: 'Amaniel G.',
    },
    category: 'BUSINESS',
    submittedAt: 'Oct 11, 2023',
    submittedTime: '02:15 PM',
    status: 'Pending',
    level: 'Intermediate',
    language: 'Amharic',
    lastUpdated: 'Oct 11, 2023',
    thumbnail: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=800&auto=format&fit=crop&q=60',
    sectionsCount: 8,
    duration: '6.2 Hours',
    description: 'Comprehensive guide to Ethiopian tax laws and regulations.',
    modules: [],
    history: []
  },
  {
    id: '3',
    title: 'Amharic for Beginners',
    instructor: {
      id: 'inst3',
      name: 'Biniyam H.',
    },
    category: 'LANGUAGE',
    submittedAt: 'Oct 11, 2023',
    submittedTime: '09:00 AM',
    status: 'Pending',
    level: 'Beginner',
    language: 'Amharic',
    lastUpdated: 'Oct 11, 2023',
    thumbnail: 'https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?w=800&auto=format&fit=crop&q=60',
    sectionsCount: 24,
    duration: '10 Hours',
    description: 'Learn the basics of Amharic language from scratch.',
    modules: [],
    history: []
  },
  {
    id: '4',
    title: 'Modern Coffee Farming Techniques',
    instructor: {
      id: 'inst4',
      name: 'Kassa W.',
    },
    category: 'AGRICULTURE',
    submittedAt: 'Oct 10, 2023',
    submittedTime: '04:30 PM',
    status: 'Pending',
    level: 'All Levels',
    language: 'English',
    lastUpdated: 'Oct 10, 2023',
    thumbnail: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=800&auto=format&fit=crop&q=60',
    sectionsCount: 5,
    duration: '3 Hours',
    description: 'Learn modern sustainable coffee farming practices.',
    modules: [],
    history: []
  }
];

// Specific course for detail view (as seen in mockup)
export const detailMockCourse: ModerationCourse = {
  id: 'qm1',
  title: 'Advanced Quantum Mechanics for Engineers',
  instructor: {
    id: 'inst5',
    name: 'Dr. Abebe Kebede',
  },
  category: 'SCIENCE & TECH',
  submittedAt: 'Oct 24, 2023',
  submittedTime: '10:30 AM',
  status: 'Pending',
  totalStudents: 1240,
  videoUrl: '/video1.mp4',
  thumbnail: 'https://images.unsplash.com/photo-1635070041078-e363dbe005cb?w=800&auto=format&fit=crop&q=60',
  sectionsCount: 12,
  duration: '14.5 Hours',
  level: 'Advanced',
  language: 'English',
  lastUpdated: 'Oct 24, 2023',
  objectives: [
    'Understand the fundamental principles of quantum mechanics.',
    'Apply Schrödinger equation to engineer-related problems.',
    'Explore wave-particle duality and its applications.',
    'Design basic quantum-inspired engineering solutions.'
  ],
  requirements: [
    'Strong background in multivariable calculus.',
    'Basic understanding of linear algebra.',
    'General knowledge of classical physics and electromagnetic theory.'
  ],
  description: 'This course provides a comprehensive deep dive into the principles of quantum mechanics, specifically tailored for engineering students and professionals. We explore the mathematical foundations, wave-particle duality, and the application of quantum systems in modern technology. \n\nBy the end of this course, you will have a solid understanding of the Schrödinger equation and its practical implications in fields like semiconductor physics and quantum computing.',
  modules: [
    {
      id: 'm1',
      title: 'Module 1: Introduction to Quantum Systems',
      lessons: [
        { id: 'l1', title: '1.1 Historical Context of Quantum Mechanics', duration: '12m', isPreviewable: true, type: 'video' },
        { id: 'l2', title: '1.2 Syllabus & Reading Materials', duration: '5m', type: 'document' },
      ]
    },
    {
      id: 'm2',
      title: 'Module 2: The Schrödinger Equation',
      lessons: [
        { id: 'l3', title: '2.1 Mathematical Foundations', duration: '25m', isPlaying: true, type: 'video' },
      ]
    }
  ],
  history: [
    { id: 'h1', action: 'Course Submitted', user: 'Dr. Abebe Kebede', date: 'Oct 24, 2023', time: '10:30 AM' },
    { id: 'h2', action: 'Review Started', user: 'Sarah M.', date: 'Oct 24, 2023', time: '02:15 PM' },
  ]
};
