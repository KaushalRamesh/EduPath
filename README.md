# EduPath

EduPath is an educational platform that helps students discover career paths, assess their aptitude, explore colleges, and track their educational journey. The platform provides an intuitive interface with dual theme support and a comprehensive admin panel for managing content.

## How the Website Works

### User Journey

1. **Landing Page** - Users arrive at the home page with navigation to different sections
2. **Career Exploration** - Browse career paths categorized by streams and see detailed information about each path
3. **Aptitude Quiz** - Take interactive quizzes to assess skills and strengths in different areas
4. **College Search** - Search and filter colleges by location, type (Government/Aided/Private), rating, courses, fees, and more
5. **Timeline Tracking** - Keep track of educational milestones and goals with an interactive timeline
6. **Theme Toggle** - Switch between dark and light themes for comfortable viewing
7. **Admin Access** - Administrators can log in to manage colleges, career paths, aptitude questions, and timelines

### Core Functionality

- **Search & Filter** - Find colleges and resources quickly with advanced filtering options
- **Data Persistence** - All data is stored in Supabase for real-time synchronization
- **Authentication** - Custom auth system with admin login capabilities
- **Responsive Design** - Works seamlessly on desktop, tablet, and mobile devices

## Tech Stack & Architecture

### Frontend
- **React 18** with TypeScript for type-safe UI components
- **Vite** for fast development and optimized builds
- **Tailwind CSS** for utility-first styling
- **shadcn/ui** component library for consistent UI elements
- **React Router** for navigation between pages
- **React Query** for efficient data fetching and caching

### Backend
- **Supabase** - PostgreSQL database with real-time capabilities
- **Supabase Auth** - Authentication and user management
- **Database Tables**:
  - `colleges` - College information including location, fees, courses, ratings
  - `aptitude_questions` - Quiz questions and answers
  - `career_paths` - Career information and descriptions

### Development Tools
- **Bun** - Fast JavaScript package manager and runtime
- **ESLint** - Code quality and style consistency
- **PostCSS** - CSS processing for Tailwind CSS

## Project Structure

```
src/
├── components/
│   ├── AdminDashboard.tsx      # Admin control panel
│   ├── AdminLogin.tsx          # Admin authentication
│   ├── AptitudeQuiz.tsx        # Quiz component
│   ├── CareerPaths.tsx         # Career exploration
│   ├── CollegeDirectory.tsx    # College search/browse
│   ├── Dashboard.tsx           # Main dashboard
│   ├── Header.tsx              # Navigation header
│   ├── Hero.tsx                # Hero section
│   ├── SearchResults.tsx       # Search results display
│   ├── TimelineTracker.tsx     # Milestone tracking
│   ├── ThemeProvider.tsx       # Dark/light theme logic
│   ├── ThemeToggle.tsx         # Theme switch button
│   ├── admin/                  # Admin management components
│   │   ├── AptitudeManagement.tsx
│   │   ├── CareerPathManagement.tsx
│   │   ├── CollegeManagement.tsx
│   │   └── TimelineManagement.tsx
│   └── ui/                     # shadcn/ui components
│
├── pages/
│   ├── Index.tsx              # Main page with routing
│   └── NotFound.tsx           # 404 page
│
├── lib/
│   ├── supabase.ts            # Supabase client & types
│   ├── auth.tsx               # Authentication logic
│   └── utils.ts               # Utility functions
│
├── hooks/
│   ├── use-mobile.tsx         # Mobile detection hook
│   └── use-toast.ts           # Toast notifications hook
│
├── data/
│   └── realColleges.ts        # Pre-loaded college data
│
└── App.tsx                    # Main app component with routing
```

## Component Breakdown

### Main Components

- **Dashboard** - Central hub displaying available features and navigation
- **Hero** - Eye-catching landing section with CTA buttons
- **Header** - Top navigation bar with theme toggle and links

### Feature Components

- **CareerPaths** - Displays career options by stream/category
- **AptitudeQuiz** - Interactive quiz with question-answer flow
- **CollegeDirectory** - College list with search, filter, and sort options
- **TimelineTracker** - Visual timeline of educational milestones
- **SearchResults** - Displays filtered college/career results

### Admin Components

- **AdminDashboard** - Main admin interface with management tabs
- **AdminLogin** - Login page for admin authentication
- **AptitudeManagement** - Add/edit/delete quiz questions
- **CareerPathManagement** - Manage career path information
- **CollegeManagement** - Manage college database
- **TimelineManagement** - Manage timeline entries

### UI Components

All UI components from shadcn/ui including buttons, dialogs, forms, tables, cards, etc. These provide consistent styling and functionality across the application.

## Running the Project Locally

### Prerequisites
- **Bun** - Download from [bun.sh](https://bun.sh) or use npm/yarn as alternative
- **Code Editor** - VS Code or similar
- **Supabase Account** - For database setup (optional, can use mock data)

### Step 1: Install Dependencies

```bash
bun install
```

This installs all packages listed in `package.json` and locks versions with `bun.lockb`.

### Step 2: Environment Setup

Create a `.env.local` file in the project root:

```
VITE_SUPABASE_URL=your_supabase_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
```

If you don't have Supabase configured, the app uses mock data from `src/data/realColleges.ts`.

### Step 3: Start Development Server

```bash
bun run dev
```

The app opens at `http://localhost:5173` with hot module replacement enabled.

### Step 4: Build for Production

```bash
bun run build
```

This creates an optimized production build in the `dist/` folder.

### Step 5: Preview Production Build

```bash
bun run preview
```

## Configuration Files

- **vite.config.ts** - Vite bundler settings and React plugin
- **tailwind.config.ts** - Tailwind CSS customization
- **tsconfig.json** - TypeScript compiler options
- **eslint.config.js** - Code linting rules
- **postcss.config.js** - CSS processing pipeline
- **components.json** - shadcn/ui configuration

## Running Commands

```bash
# Development
bun run dev              # Start dev server

# Building
bun run build            # Create production build
bun run preview          # Preview production build locally

# Code Quality
bun run lint             # Check code with ESLint
```

---

**Tech Stack Summary**: React 18 + TypeScript + Vite + Tailwind CSS + Supabase
