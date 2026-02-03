# EduPath

A comprehensive educational platform for career guidance, aptitude assessment, and college exploration. EduPath helps students discover their ideal career paths, take aptitude quizzes, explore colleges, and track their educational timeline.

## Features

- **Career Path Guidance** - Explore various career paths and streams with detailed information
- **Aptitude Quiz** - Take interactive quizzes to assess your strengths and skills
- **College Directory** - Browse and search through colleges with comprehensive details
- **Timeline Tracker** - Track your educational milestones and goals
- **Admin Dashboard** - Manage aptitudes, career paths, colleges, and timelines
- **Dark/Light Theme** - Toggle between dual themes for personalized experience
- **Search Functionality** - Quickly find colleges, careers, and other resources
- **Responsive Design** - Works seamlessly across all devices

## Tech Stack

- **Frontend Framework**: React 18 with TypeScript
- **Build Tool**: Vite
- **Styling**: Tailwind CSS
- **UI Components**: shadcn/ui
- **Backend/Database**: Supabase
- **Package Manager**: Bun
- **Authentication**: Custom auth system with Supabase

## Getting Started

### Prerequisites

- Node.js/Bun installed
- GitHub account (for cloning)

### Installation

1. Clone the repository:
```bash
git clone https://github.com/KaushalRamesh/EduPath.git
cd EduPath
```

2. Install dependencies:
```bash
bun install
```

3. Start the development server:
```bash
bun run dev
```

4. Open [http://localhost:5173](http://localhost:5173) in your browser

### Build for Production

```bash
bun run build
```

## Project Structure

```
src/
├── components/          # React components
│   ├── admin/          # Admin dashboard components
│   ├── ui/             # UI component library (shadcn)
│   └── *.tsx           # Main feature components
├── pages/              # Page components
├── hooks/              # Custom React hooks
├── lib/                # Utility functions and Supabase config
├── data/               # Static data and college information
└── App.tsx             # Main application component
```

## Key Components

- **Dashboard** - Main user dashboard with navigation
- **AdminDashboard** - Admin panel for managing content
- **AptitudeQuiz** - Interactive aptitude assessment
- **CareerPaths** - Career exploration and guidance
- **CollegeDirectory** - College search and information
- **TimelineTracker** - Educational milestone tracking
- **AuthModal** - Authentication interface
- **ThemeProvider** - Theme context for dark/light modes

## Configuration Files

- `tailwind.config.ts` - Tailwind CSS configuration
- `vite.config.ts` - Vite build configuration
- `tsconfig.json` - TypeScript configuration
- `eslint.config.js` - ESLint rules
- `postcss.config.js` - PostCSS configuration

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Support

For support, please open an issue on the [GitHub repository](https://github.com/KaushalRamesh/EduPath/issues).

---

Built with ❤️ by the EduPath team
