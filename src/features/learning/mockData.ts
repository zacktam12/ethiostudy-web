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
          article: "Welcome to the course! In this introductory lesson, we provide an overview of what you will learn. Next.js is a powerful React framework that enables server-side rendering, static site generation, and more. This course is designed to take you from a beginner to a pro in building modern web applications.",
          resources: [
            { id: "res-1", title: "Course Syllabus", type: "file", url: "/syllabus.pdf", fileSize: "1.2 MB" },
            { id: "res-2", title: "React Documentation", type: "link", url: "https://react.dev" }
          ],
          questions: [
            {
              id: "q-1",
              title: "What is the best way to structure a Next.js project?",
              content: "I'm starting a new large-scale project and I'm wondering if the atomic design pattern is still recommended with the App Router architecture.",
              author: "Abebe Bekele",
              authorAvatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Abebe",
              createdAt: "2024-02-15T10:00:00Z",
              upvotes: 12,
              role: 'student',
              answers: [
                {
                  id: "a-1",
                  author: "Dr. Sarah Johnson",
                  authorAvatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah",
                  content: "With the App Router, it's often better to group components by feature rather than strictly by atomic type. This keeps your server components and their corresponding styles/types close together.",
                  createdAt: "2024-02-15T14:30:00Z",
                  upvotes: 25,
                  role: 'instructor'
                },
                {
                  id: "a-2",
                  author: "Samuel Girma",
                  authorAvatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Samuel",
                  content: "I agree with Dr. Sarah. I've been using feature-based folder structures and it's much easier to manage.",
                  createdAt: "2024-02-16T09:00:00Z",
                  upvotes: 4,
                  role: 'student'
                }
              ]
            },
            {
              id: "q-2",
              title: "Issue with Server Actions in development",
              content: "I keep getting a 'module not found' error when trying to use 'use server' in a separate file. Any ideas?",
              author: "Kebede Tolosa",
              authorAvatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Kebede",
              createdAt: "2024-02-18T09:15:00Z",
              upvotes: 5,
              role: 'student',
              answers: [
                {
                  id: "a-3",
                  author: "John Doe",
                  authorAvatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=John",
                  content: "Make sure you have correctly initialized your Next.js project and that you're using a compatible version of Node.js. Also, verify that the file with 'use server' is properly imported in your component.",
                  createdAt: "2024-02-18T11:00:00Z",
                  upvotes: 10,
                  role: 'instructor'
                }
              ]
            },
            {
              id: "q-3",
              title: "When will the next section be released?",
              content: "I'm really enjoying the course so far! Just wondering when the Advanced Patterns section will be available.",
              author: "Marta Hailu",
              authorAvatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Marta",
              createdAt: "2024-02-19T16:45:00Z",
              upvotes: 8,
              role: 'student',
              answers: [
                {
                  id: "a-4",
                  author: "John Doe",
                  authorAvatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=John",
                  content: "Hi Marta! Glad you're liking it. The next section is scheduled for release this coming Friday. Stay tuned!",
                  createdAt: "2024-02-20T08:30:00Z",
                  upvotes: 2,
                  role: 'instructor'
                },
                {
                  id: "a-4-1",
                  author: "Marta Hailu",
                  authorAvatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Marta",
                  content: "Awesome! Thanks for the quick reply, John. Can't wait!",
                  createdAt: "2024-02-20T09:45:00Z",
                  upvotes: 1,
                  role: 'student'
                }
              ]
            },
            {
              id: "q-1-2",
              title: "Recommendation for UI libraries?",
              content: "What do you all suggest for UI components? Shadcn/ui or MUI?",
              author: "Yonas Gebre",
              authorAvatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Yonas",
              createdAt: "2024-02-20T15:20:00Z",
              upvotes: 7,
              role: 'student',
              answers: [
                {
                  id: "a-1-2-1",
                  author: "Dr. Sarah Johnson",
                  authorAvatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah",
                  content: "In this course, we heavily use Shadcn/ui because it gives you full control over the code since you own the components. MUI is great but can be quite heavy for Next.js projects.",
                  createdAt: "2024-02-20T16:10:00Z",
                  upvotes: 15,
                  role: 'instructor'
                }
              ]
            }
          ]
        },
        {
          id: "les-2",
          title: "Setting up your environment",
          duration: "10:00",
          type: "video",
          videoUrl: "/video2.mp4",
          article: "Setting up your development environment is the first step towards success. We will walk you through installing Node.js, setting up VS Code, and initializing your first Next.js project. Proper setup ensures a smooth development experience throughout the course.",
          resources: [
            { id: "res-3", title: "Node.js Installation Guide", type: "file", url: "/node-setup.pdf", fileSize: "0.8 MB" },
            { id: "res-4", title: "VS Code Extensions List", type: "link", url: "https://marketplace.visualstudio.com" }
          ],
          questions: [
            {
              id: "q-4",
              title: "Which Node.js version is recommended?",
              content: "The latest LTS is 20.x, but some projects use 18.x. Which one should I use for this course?",
              author: "Tadesse Alemu",
              authorAvatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Tadesse",
              createdAt: "2024-02-20T12:00:00Z",
              upvotes: 3,
              role: 'student',
              answers: [
                {
                  id: "a-5",
                  author: "John Doe",
                  authorAvatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=John",
                  content: "I recommend using the latest LTS (20.x) as it has the best support for the features we use in this course.",
                  createdAt: "2024-02-20T13:30:00Z",
                  upvotes: 5,
                  role: 'instructor'
                }
              ]
            }
          ]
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
          article: "The App Router is a new paradigm in Next.js development. It uses React Server Components to deliver faster, more efficient web pages. In this section, we dive deep into how routing works, how to handle dynamic segments, and how to optimize your application's structure.",
          questions: [
            {
              id: "q-3-1",
              title: "Difference between 'page.tsx' and 'layout.tsx'?",
              content: "I'm a bit confused. Does the layout re-render when I navigate between pages in the same folder?",
              author: "Selamawit Tadesse",
              authorAvatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Selam",
              createdAt: "2024-02-18T14:00:00Z",
              upvotes: 9,
              role: 'student',
              answers: [
                {
                  id: "a-3-1-1",
                  author: "John Doe",
                  authorAvatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=John",
                  content: "Great question! Layouts preserve state and do not re-render on navigation between their children. Pages, however, will always re-render.",
                  createdAt: "2024-02-18T15:30:00Z",
                  upvotes: 12,
                  role: 'instructor'
                }
              ]
            }
          ]
        },
        {
          id: "les-4",
          title: "Layouts and Pages",
          duration: "12:00",
          type: "video",
          videoUrl: "/video2.mp4",
          article: "Layouts and pages are the building blocks of your Next.js app. Learn how to create nested layouts, shared components, and page-specific logic. We also explore the difference between server and client components and when to use each for the best performance.",
          questions: [
            {
              id: "q-4-1",
              title: "Can I use 'use client' inside a 'layout.tsx'?",
              content: "I want to add a theme switcher in my root layout. Is it okay to make my root layout a client component?",
              author: "Dawit Kassahun",
              authorAvatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Dawit",
              createdAt: "2024-02-19T20:00:00Z",
              upvotes: 18,
              role: 'student',
              answers: [
                {
                  id: "a-4-1-1",
                  author: "Dr. Sarah Johnson",
                  authorAvatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah",
                  content: "While possible, it's better to keep your layout as a server component for SEO and performance. Instead, create a separate 'ThemeProvider' client component and wrap your layout's children with it.",
                  createdAt: "2024-02-19T21:45:00Z",
                  upvotes: 30,
                  role: 'instructor'
                },
                {
                  id: "a-4-1-2",
                  author: "Elias Teshome",
                  authorAvatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Elias",
                  content: "Thanks for this! I was about to make the whole layout client-side. This 'provider' pattern makes so much more sense.",
                  createdAt: "2024-02-20T10:15:00Z",
                  upvotes: 6,
                  role: 'student'
                }
              ]
            }
          ]
        }
      ]
    }
  ]
};
