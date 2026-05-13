# 🎓 EthioStudy Web

EthioStudy is a comprehensive e-learning platform designed to bridge the gap between educators and learners. This repository houses the front-end application built with modern web technologies, focusing on accessibility, performance, and responsive design.

## 🌟 Key Features

- **Learner Portal**: Course exploration, video player integration (`react-player`), progress tracking, quizzes, and digital certificates.
- **Instructor Dashboard**: Course uploading with drag-and-drop (`react-dropzone`, `@dnd-kit/core`), lesson management, payout tracking, and student analytics (`recharts`).
- **Admin Panel**: User moderation, category management, financial overviews (payments and payouts), and platform-wide configurations.
- **Smart Learning Assistant**: Integrated chatbot powered by AI to assist students with their coursework.
- **E-commerce & Payments**: Cart functionality, wishlist, and secure payment processing.
- **Accessibility (a11y)**: Built-in screen reader support, keyboard shortcuts, and `axe-core` compliant UI elements.

---

## 🔧 Tech Stack Overview

### Core Technologies
- **Framework:** Next.js 16 (App Router)
- **Language:** TypeScript 5.x
- **Styling:** Tailwind CSS + UI components via shadcn/ui (Radix UI)
- **State Management & Data Fetching:** TanStack Query (React Query v5)

### Key Libraries
- **Forms & Validation:** React Hook Form + Zod validation
- **Data Tables:** TanStack Table v8
- **Charts & Visualization:** Recharts
- **Notifications:** Sonner
- **Media & Content:** React Player (video), React Markdown, Mammoth (document parsing), pdfjs-dist
- **Theme:** `next-themes` (Dark/Light mode)
- **Animations:** Framer Motion, `tw-animate-css`

---

## 📁 Project Structure

The project follows a feature-driven architectural pattern utilizing Next.js App Router:

```bash
src/
├── app/                  # Next.js App Router routes (Pages, Layouts, API routes)
│   ├── (admin)/          # Admin Dashboard routes
│   ├── (main)/           # Public-facing and Learner routes
│   ├── (wizard)/         # Multi-step forms (e.g., Instructor application)
│   └── auth/             # Authentication routes (Login, Register)
├── components/           # Reusable UI components
│   ├── a11y/             # Accessibility utilities (Announcements, skip links)
│   ├── common/           # Shared atoms/molecules (Buttons, Inputs, Headers)
│   └── ui/               # Base shadcn component library
├── features/             # Domain-specific components and logic (auth, courses, admin, etc.)
├── lib/                  # Framework configurations (React Query, Utils, API Interceptors)
├── services/             # API communication layers separated by domain
├── styles/               # Global styling, accessibility css
├── types/                # Global TypeScript definitions
└── utils/                # Pure utility functions (Dates, Formatting, Helpers)
```

---

## 🚀 Getting Started for Developers

### Prerequisites
- Node.js (v20+ recommended)
- npm, yarn, or pnpm
- Running instance of the [EthioStudy API](https://github.com/Tesfatsion-Gudeta/ethiostudy-api)

### Step 1: Environment Setup
Clone the repository and install dependencies:

```bash
git clone https://github.com/Tesfatsion-Gudeta/ethiostudy-web.git
cd ethiostudy-web
npm install
```

### Step 2: Configuration
Create a local environment file and provide your backend variables:

```bash
cp .env.example .env.local
```
*(Ensure all required variables such as `NEXT_PUBLIC_API_URL` are set appropriately)*

### Step 3: Run the Development Server
Start the Next.js development server:

```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

---

## 📜 Available Scripts

- `npm run dev`: Starts the local development server at port 3000.
- `npm run build`: Compiles the application for production deployment.
- `npm run start`: Runs the compiled production build locally.
- `npm run lint`: Analyzes the codebase using ESLint to spot potential issues.

---

## 🤝 Contribution Guidelines

1. **Architecture Rule**: Keep business logic out of UI components. Utilize the `services` directory for API calls and the `features` directory for domain-specific UI patterns.
2. **Commit Standard**: Use descriptive commit messages (e.g., `feat: added instructor earnings chart`, `fix: resolved hydration error in navbar`).
3. **Accessibility**: All new UI components must be keyboard-navigable and screen-reader compliant. See the `components/a11y` folder for helpers.

---

## 📞 Support & Communication

- **Backend API:** [https://github.com/Tesfatsion-Gudeta/ethiostudy-api](https://github.com/Tesfatsion-Gudeta/ethiostudy-api)
- **Design Mockups:** [Figma Link](https://stitch.withgoogle.com/projects/14448191042368031106)
