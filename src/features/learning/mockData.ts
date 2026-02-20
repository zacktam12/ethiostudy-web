import { Course } from "@/lib/mock-courses";

export const MOCK_LEARNING_COURSE: Course = {
  id: "learn-1",
  slug: "mastering-react-and-nextjs",
  title: "Mastering React and Next.js 16",
  subtitle: "Build professional web applications with the latest features of React and Next.js.",
  instructor: "John Doe",
  instructorDetails: {
    name: "John Doe",
    headline: "Senior Software Engineer",
    bio: "Expert in modern web technologies with over 10 years of experience.",
    students: 5000,
    courses: 3,
    rating: 4.9,
    avatarUrl: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=200&auto=format&fit=crop"
  },
  thumbnailUrl: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?q=80&w=2940&auto=format&fit=crop",
  rating: 4.9,
  ratingCount: 1200,
  price: 49.99,
  category: "Development",
  level: "Intermediate",
  description: "Learn how to build scalable, high-performance web applications using React and Next.js. This course covers everything from basic hooks to advanced server actions and partial prereleasing.",
  learningObjectives: [
    "Master React Hooks and Context API",
    "Understand Next.js App Router architecture",
    "Implement Server Actions and Data Fetching",
    "Build a production-ready application"
  ],
  lastUpdated: "02/2024",
  language: "English",
  curriculum: [
    {
      id: "sec-1",
      title: "Introduction to Next.js",
      lectures: [
        {
          id: "les-1",
          title: "Introduction",
          duration: "05:00",
          type: "video",
          videoUrl: "/video1.mp4",
          article: "Welcome to the course! In this introductory lesson, we provide an overview of what you will learn. Next.js is a powerful React framework that enables server-side rendering, static site generation, and more. This course is designed to take you from a beginner to a pro in building modern web applications."
        },
        {
          id: "les-2",
          title: "Setting up your environment",
          duration: "10:00",
          type: "video",
          videoUrl: "/video2.mp4",
          article: "Setting up your development environment is the first step towards success. We will walk you through installing Node.js, setting up VS Code, and initializing your first Next.js project. Proper setup ensures a smooth development experience throughout the course."
        },
        {
          id: "quiz-1",
          title: "Section 1 Quiz",
          duration: "15:00",
          type: "quiz",
          quiz: {
            questions: [
              {
                id: "q1",
                question: "What is Next.js primarily used for?",
                options: [
                  "Building backend APIs only",
                  "Building production-ready React applications",
                  "Styling web pages",
                  "Managing databases"
                ],
                correctAnswer: 1,
                explanation: "Next.js is a React framework that provides features like SSR, SSG, and routing to build full-stack web applications."
              },
              {
                id: "q2",
                question: "Which hook is used for client-side state in React?",
                options: [
                  "useEffect",
                  "useRouter",
                  "useState",
                  "useServerAction"
                ],
                correctAnswer: 2,
                explanation: "useState is the core React hook for managing state within a functional component."
              },
              {
                id: "q3",
                question: "Next.js App Router uses which components by default?",
                options: [
                  "Client Components",
                  "Server Components",
                  "Class Components",
                  "Redux Components"
                ],
                correctAnswer: 1,
                explanation: "In the App Router, all components in the app directory are React Server Components by default."
              }
            ],
            timeLimit: 15,
            passScore: 70
          }
        }
      ]
    },
    {
      id: "sec-2",
      title: "Core Concepts",
      lectures: [
        {
          id: "les-3",
          title: "Understanding App Router",
          duration: "15:00",
          type: "video",
          videoUrl: "/video1.mp4",
          article: "The App Router is a new paradigm in Next.js development. It uses React Server Components to deliver faster, more efficient web pages. In this section, we dive deep into how routing works, how to handle dynamic segments, and how to optimize your application's structure."
        },
        {
          id: "les-4",
          title: "Layouts and Pages",
          duration: "12:00",
          type: "video",
          videoUrl: "/video2.mp4",
          article: "Layouts and pages are the building blocks of your Next.js app. Learn how to create nested layouts, shared components, and page-specific logic. We also explore the difference between server and client components and when to use each for the best performance."
        }
      ]
    }
  ]
};
