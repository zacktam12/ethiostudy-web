export interface QAAnswer {
  id: string;
  author: string;
  authorAvatar?: string;
  content: string;
  createdAt: string;
  upvotes: number;
  role: "student" | "instructor";
}

export interface QAQuestion {
  id: string;
  title: string;
  content: string;
  author: string;
  authorAvatar?: string;
  createdAt: string;
  upvotes: number;
  answers: QAAnswer[];
  role: "student" | "instructor";
}

export interface Resource {
  id: string;
  title: string;
  type: "file" | "link";
  url: string;
  fileSize?: string;
  fileType?: string;
}

export interface CurriculumItem {
  id: string;
  title: string;
  duration: string;
  type: "video" | "quiz" | "assignment";
  isFreePreview?: boolean;
  description?: string;
  videoUrl?: string;
  article?: string;
  resources?: Resource[];
  questions?: QAQuestion[];
  quiz?: {
    id?: string;
    type?: "PRACTICE" | "SECTION_QUIZ" | "FINAL_EXAM";
    questions: {
      id: string;
      question: string;
      options: string[];
      correctAnswer: number;
      explanation?: string;
    }[];
    timeLimit?: number; // in minutes
    passScore: number;
  };
}

export interface CurriculumSection {
  id: string;
  title: string;
  description?: string;
  lectures: CurriculumItem[];
}

export interface Instructor {
  name: string;
  bio: string;
  headline: string;
  students: number;
  courses: number;
  rating: number;
  avatarUrl: string;
}

export interface Review {
  id: string;
  user: string;
  avatarUrl: string;
  rating: number;
  date: string;
  comment: string;
}

export interface Course {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  instructor: string;
  instructorDetails: Instructor;
  thumbnailUrl: string;
  promoVideoUrl?: string;
  rating: number;
  ratingCount: number;
  price: number;
  discountPrice?: number;
  isBestseller?: boolean;
  isPremium?: boolean;
  category: string;
  level: string;
  description: string;
  learningObjectives: string[];
  lastUpdated: string;
  language: string;
  curriculum: CurriculumSection[];
  reviews?: Review[];
}

export const MOCK_COURSES: Course[] = [
  {
    id: "1",
    slug: "complete-web-development-bootcamp",
    title: "Complete Web Development Bootcamp 2024",
    subtitle:
      "Become a full-stack web developer with just one course. HTML, CSS, Javascript, Node, React, MongoDB, Web3 and DApps.",
    instructor: "Dr. Angela Yu",
    instructorDetails: {
      name: "Dr. Angela Yu",
      headline: "Developer and Lead Instructor",
      bio: "I'm Angela, I'm a developer with a passion for teaching. I'm the lead instructor at the London App Brewery, London's leading Programming Bootcamp. I've helped hundreds of thousands of students learn to code and change their lives by becoming a developer.",
      students: 125000,
      courses: 7,
      rating: 4.8,
      avatarUrl:
        "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=200&auto=format&fit=crop",
    },
    thumbnailUrl:
      "https://images.unsplash.com/photo-1593720213428-28a5b9e94613?q=80&w=2940&auto=format&fit=crop",
    promoVideoUrl: "/video1.mp4",
    rating: 4.8,
    ratingCount: 12500,
    price: 99.99,
    discountPrice: 19.99,
    isBestseller: true,
    category: "Development",
    level: "Beginner",
    description:
      "Join the highest rated web development course on EthioStudy. This course is for anyone who wants to learn web development from scratch. No prior experience is needed. We will start from the very basics and work our way up to advanced concepts like React, Node.js, and Web3.",
    learningObjectives: [
      "Build 16 web development projects for your portfolio",
      "Learn the latest technologies, including Javascript, React, Node and even Web3 development",
      "Building fully-fledged websites and web apps for your startup or business",
      "Master backend development with Node",
      "Learn professional developer best practices",
    ],
    lastUpdated: "10/2023",
    language: "English",
    curriculum: [
      {
        id: "s1",
        title: "Introduction",
        lectures: [
          {
            id: "l1",
            title: "Welcome to the Course",
            duration: "05:20",
            type: "video",
            isFreePreview: true,
            videoUrl: "/video1.mp4",
          },
          {
            id: "l2",
            title: "How to get the most out of the course",
            duration: "10:15",
            type: "video",
            isFreePreview: true,
            videoUrl: "/video2.mp4",
          },
        ],
      },
      {
        id: "s2",
        title: "HTML 5",
        lectures: [
          {
            id: "l3",
            title: "Introduction to HTML",
            duration: "15:00",
            type: "video",
          },
          {
            id: "l4",
            title: "HTML Tags and Elements",
            duration: "20:30",
            type: "video",
          },
          {
            id: "l5",
            title: "HTML Challenge",
            duration: "10:00",
            type: "assignment",
          },
        ],
      },
      {
        id: "s3",
        title: "CSS 3",
        lectures: [
          {
            id: "l6",
            title: "Introduction to CSS",
            duration: "12:00",
            type: "video",
          },
          {
            id: "l7",
            title: "CSS Selectors",
            duration: "18:45",
            type: "video",
          },
        ],
      },
    ],
    reviews: [
      {
        id: "r1",
        user: "James Sullivan",
        avatarUrl: "https://i.pravatar.cc/150?u=a042581f4e29026024d",
        rating: 5,
        date: "2 weeks ago",
        comment:
          "This course was absolutely amazing! I went from knowing nothing about web development to building my own full-stack applications. Angela is a fantastic teacher.",
      },
      {
        id: "r2",
        user: "Sarah Jenkins",
        avatarUrl: "https://i.pravatar.cc/150?u=a042581f4e29026704d",
        rating: 4,
        date: "1 month ago",
        comment:
          "Great content, but some of the tools used in the early sections are a bit outdated. However, the core concepts are explained very well.",
      },
      {
        id: "r3",
        user: "Michael Chen",
        avatarUrl: "https://i.pravatar.cc/150?u=a04258114e29026302d",
        rating: 5,
        date: "2 months ago",
        comment:
          "The Web3 section alone is worth the price of the course. Highly recommended!",
      },
      {
        id: "r4",
        user: "Emily Rodriguez",
        avatarUrl: "https://i.pravatar.cc/150?u=a042581f4e29026024d",
        rating: 5,
        date: "3 weeks ago",
        comment:
          "I love how the course is structured. The challenges really help reinforce what you learn.",
      },
      {
        id: "r5",
        user: "David Kim",
        avatarUrl: "https://i.pravatar.cc/150?u=a042581f4e29026704d",
        rating: 3,
        date: "4 months ago",
        comment:
          "Good course for beginners, but I felt the pace was a bit too slow for me.",
      },
    ],
  },
  {
    id: "2",
    slug: "machine-learning-az",
    title: "Machine Learning A-Z™: AI, Python & R + ChatGPT",
    subtitle:
      "Learn to create Machine Learning Algorithms in Python and R from two Data Science experts. Code templates included.",
    instructor: "Kirill Eremenko",
    instructorDetails: {
      name: "Kirill Eremenko",
      headline: "Data Science Instructor",
      bio: "I'm a Data Scientist and Forex Systems Expert. I teach Data Science/Machine Learning/Deep Learning/Artificial Intelligence.",
      students: 89000,
      courses: 5,
      rating: 4.6,
      avatarUrl:
        "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=200&auto=format&fit=crop",
    },
    thumbnailUrl:
      "https://images.unsplash.com/photo-1555949963-aa79dcee981c?q=80&w=2940&auto=format&fit=crop",
    rating: 4.6,
    ratingCount: 8900,
    price: 129.99,
    discountPrice: 24.99,
    isPremium: true,
    category: "Data Science",
    level: "Intermediate",
    description:
      "Interested in the field of Machine Learning? Then this course is for you! Used by two professional Data Scientists so that we can share our knowledge and help you learn complex theory, algorithms, and coding libraries in a simple way.",
    learningObjectives: [
      "Master Machine Learning on Python & R",
      "Have a great intuition of many Machine Learning models",
      "Make accurate predictions",
      "Make robust Machine Learning analysis",
      "Use Machine Learning for personal purpose",
    ],
    lastUpdated: "11/2023",
    language: "English",
    curriculum: [
      {
        id: "s1",
        title: "Data Preprocessing",
        lectures: [
          {
            id: "l1",
            title: "Importing the Libraries",
            duration: "05:00",
            type: "video",
          },
          {
            id: "l2",
            title: "Importing the Dataset",
            duration: "08:00",
            type: "video",
          },
        ],
      },
    ],
  },
  {
    id: "3",
    slug: "digital-marketing-masterclass",
    title: "The Ultimate Digital Marketing Course - 12 Courses in 1",
    subtitle:
      "Master Digital Marketing Strategy, Social Media Marketing, SEO, YouTube, Email, Facebook Marketing, Analytics & More!",
    instructor: "Rob Percival",
    instructorDetails: {
      name: "Rob Percival",
      headline: "Web Developer and Teacher",
      bio: "Hi! I'm Rob. I have a degree in Mathematics from Cambridge University and you might call me a bit of a coding geek.",
      students: 50000,
      courses: 10,
      rating: 4.5,
      avatarUrl:
        "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=200&auto=format&fit=crop",
    },
    thumbnailUrl:
      "https://images.unsplash.com/photo-1432888498266-38ffec3eaf0a?q=80&w=2948&auto=format&fit=crop",
    rating: 4.5,
    ratingCount: 5400,
    price: 0,
    discountPrice: 0,
    category: "Marketing",
    level: "Beginner",
    description:
      "This comprehensive course covers all major aspects of digital marketing. From SEO to social media, you will learn everything you need to know.",
    learningObjectives: [
      "Grow a business online from scratch",
      "Make money as an affiliate marketer",
      "Get hired as a digital marketing expert",
      "Work from home as a freelance marketer",
    ],
    lastUpdated: "09/2023",
    language: "English",
    curriculum: [],
  },
  {
    id: "4",
    slug: "financial-analysis-valuation",
    title: "Financial Analysis and Valuation for Beginners",
    subtitle:
      "Learn the fundamentals of financial analysis and valuation. Understand financial statements and how to value a company.",
    instructor: "New York Institute of Finance",
    instructorDetails: {
      name: "New York Institute of Finance",
      headline: "Financial Education",
      bio: "Standard bearer for the financial services industry for over 90 years.",
      students: 3000,
      courses: 3,
      rating: 4.7,
      avatarUrl:
        "https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=200&auto=format&fit=crop",
    },
    thumbnailUrl:
      "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?q=80&w=2940&auto=format&fit=crop",
    rating: 4.7,
    ratingCount: 3200,
    price: 49.99,
    discountPrice: 49.99,
    isPremium: true,
    category: "Finance",
    level: "Beginner",
    description: "A complete guide to financial analysis.",
    learningObjectives: ["Understand Balance Sheets", "Analyze Cash Flows"],
    lastUpdated: "08/2023",
    language: "English",
    curriculum: [],
  },
  {
    id: "5",
    slug: "photography-masterclass",
    title: "Photography Masterclass: A Complete Guide to Photography",
    subtitle:
      "The Best Online Professional Photography Class: How to Take Amazing Photos for Beginners & Advanced Photographers.",
    instructor: "Phil Ebiner",
    instructorDetails: {
      name: "Phil Ebiner",
      headline: "Top Rated Instructor",
      bio: "I've taught over 2 million students how to create videos, take photos, and start businesses.",
      students: 20000,
      courses: 15,
      rating: 4.8,
      avatarUrl:
        "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=200&auto=format&fit=crop",
    },
    thumbnailUrl:
      "https://images.unsplash.com/photo-1542038784456-1ea0e93ca64b?q=80&w=2837&auto=format&fit=crop",
    rating: 4.8,
    ratingCount: 21000,
    price: 199.99,
    discountPrice: 14.99,
    isBestseller: true,
    category: "Photography",
    level: "All Levels",
    description:
      "Take better photos today with this complete photography course.",
    learningObjectives: ["Master your camera", "Edit photos like a pro"],
    lastUpdated: "07/2023",
    language: "English",
    curriculum: [],
  },
  {
    id: "6",
    slug: "ios-17-swift-5-bootcamp",
    title: "iOS 17 & Swift 5 - The Complete iOS App Development Bootcamp",
    subtitle:
      "From Beginner to iOS App Developer with Just One Course! Fully Updated with a Comprehensive Module Dedicated to SwiftUI!",
    instructor: "Dr. Angela Yu",
    instructorDetails: {
      name: "Dr. Angela Yu",
      headline: "Developer and Lead Instructor",
      bio: "I'm Angela, I'm a developer with a passion for teaching.",
      students: 125000,
      courses: 7,
      rating: 4.9,
      avatarUrl:
        "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=200&auto=format&fit=crop",
    },
    thumbnailUrl:
      "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?q=80&w=2940&auto=format&fit=crop",
    rating: 4.9,
    ratingCount: 9800,
    price: 149.99,
    discountPrice: 29.99,
    category: "Development",
    level: "Advanced",
    description: "Learn iOS Development from scratch.",
    learningObjectives: ["Build iOS apps", "Master Swift"],
    lastUpdated: "12/2023",
    language: "English",
    curriculum: [],
  },
  {
    id: "7",
    slug: "graphic-design-masterclass",
    title: "Graphic Design Masterclass - Learn GREAT Design",
    subtitle:
      "The Ultimate Graphic Design Course Which Covers Photoshop, Illustrator, InDesign, Design Theory, Branding and Logo Design",
    instructor: "Lindsay Marsh",
    instructorDetails: {
      name: "Lindsay Marsh",
      headline: "Graphic Designer",
      bio: "I have been a graphic designer for over 15 years.",
      students: 15600,
      courses: 4,
      rating: 4.7,
      avatarUrl:
        "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=200&auto=format&fit=crop",
    },
    thumbnailUrl:
      "https://images.unsplash.com/photo-1626785774573-4b7993125486?q=80&w=2940&auto=format&fit=crop",
    rating: 4.7,
    ratingCount: 15600,
    price: 94.99,
    discountPrice: 18.99,
    isBestseller: true,
    category: "Design",
    level: "Intermediate",
    description: "Learn graphic design principles.",
    learningObjectives: ["Photoshop", "Illustrator"],
    lastUpdated: "06/2023",
    language: "English",
    curriculum: [],
  },
  {
    id: "8",
    slug: "microsoft-excel-course",
    title: "Microsoft Excel - Excel from Beginner to Advanced",
    subtitle:
      "Excel with this A-Z Microsoft Excel Course. Microsoft Excel 2010, 2013, 2016, Excel 2019 and Office 365",
    instructor: "Kyle Pew",
    instructorDetails: {
      name: "Kyle Pew",
      headline: "Excel Expert",
      bio: "Microsoft Certified Trainer.",
      students: 45000,
      courses: 2,
      rating: 4.6,
      avatarUrl:
        "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=200&auto=format&fit=crop",
    },
    thumbnailUrl:
      "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?q=80&w=2940&auto=format&fit=crop",
    rating: 4.6,
    ratingCount: 45000,
    price: 109.99,
    discountPrice: 22.99,
    category: "Office Productivity",
    level: "All Levels",
    description: "Master Excel.",
    learningObjectives: ["Formulas", "Pivot Tables"],
    lastUpdated: "05/2023",
    language: "English",
    curriculum: [],
  },
];
