# Aspire Fitness Frontend

A modern, responsive fitness tracking application built with React, TypeScript, Vite, and Tailwind CSS. Track your workouts, monitor progress, and achieve your fitness goals.

## 🚀 Features

- **User Dashboard** - View personalized fitness statistics and recent workouts
- **Workout Tracking** - Log exercises, reps, weights, and cardio metrics
- **Progress Monitoring** - Track weight, body composition, and fitness streaks
- **Statistics** - Analyze your fitness data with comprehensive metrics
- **Responsive Design** - Works seamlessly on desktop, tablet, and mobile devices
- **Type-Safe** - Built with TypeScript for robust code quality

## 📋 Project Structure

```
src/
├── components/          # Reusable React components
│   ├── Button.tsx      # Custom button component
│   ├── Card.tsx        # Card layout component
│   ├── Header.tsx      # Application header
│   ├── StatsOverview.tsx    # Statistics display
│   ├── UserProfile.tsx      # User profile component
│   └── WorkoutList.tsx      # Workout list display
├── context/            # React context providers (for future use)
├── hooks/              # Custom React hooks
│   └── useFitnessData.ts    # Fitness data management hook
├── pages/              # Page components
│   └── Dashboard.tsx        # Main dashboard page
├── types/              # TypeScript type definitions
│   └── index.ts        # All type exports
├── utils/              # Utility functions
│   ├── formatters.ts   # Date and formatting utilities
│   └── statistics.ts   # Statistics calculation functions
├── App.tsx             # Main application component
├── App.css             # Application styles
├── index.css           # Global styles with Tailwind
└── main.tsx            # Application entry point
```

## 🛠️ Tech Stack

- **React 18** - UI framework
- **TypeScript** - Type-safe JavaScript
- **Vite** - Fast build tool and dev server
- **Tailwind CSS** - Utility-first CSS framework
- **@tailwindcss/postcss** - PostCSS plugin for Tailwind
- **ESLint** - Code quality linting

## 📦 Getting Started

### Prerequisites
- Node.js 18+ and npm 9+

### Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm run dev
```

The application will be available at `http://localhost:5173`

## 🏗️ Available Scripts

- **`npm run dev`** - Start the development server with hot module replacement
- **`npm run build`** - Build the application for production
- **`npm run preview`** - Preview the production build locally
- **`npm run lint`** - Run ESLint to check code quality
- **`npm run type-check`** - Run TypeScript compiler check

## 🎨 Components

### UserProfile
Displays user information including name, email, age, weight, height, and BMI calculation.

### StatsOverview
Shows key fitness statistics in a grid layout:
- Total workouts
- Calories burned
- Total duration
- Weekly average
- Current streak
- Longest streak

### WorkoutList
Lists workouts with details including:
- Workout name and date
- Duration and calories
- Exercise count
- Notes

### Button
Customizable button component with variants (primary, secondary, danger, success) and sizes (sm, md, lg).

### Card
Generic card wrapper for content with optional title and subtitle.

## 📊 Data Types

The application uses TypeScript interfaces for type safety:

- **User** - User profile information
- **Exercise** - Exercise definitions with metadata
- **Workout** - Completed workout sessions
- **WorkoutSet** - Individual sets within a workout
- **ProgressMetric** - Body measurement tracking
- **UserStatistics** - Aggregated fitness statistics

## 🎯 Sample Data

The application includes sample data for demonstration:
- One sample user (Alex Johnson)
- Three sample workouts with different exercise types
- Includes cardio, strength training, and mixed workouts

## 🚀 Future Features

- User authentication and profiles
- Backend API integration
- Workout templates and exercise database
- Progress charts and analytics
- Social features (friends, challenges)
- Mobile app version
- Meal tracking and nutrition insights

## 📝 Development Notes

- All components are functional components using React hooks
- State management is handled with `useState` and custom hooks
- Tailwind CSS is configured for responsive design
- TypeScript strict mode is enabled for maximum type safety
- ESLint is configured to maintain code quality

## 📄 License

This project is licensed under the MIT License.

## 👤 Author

Created as a modern fitness tracking application starter.

---

**Happy training! 💪**

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend updating the configuration to enable type-aware lint rules:

```js
export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...

      // Remove tseslint.configs.recommended and replace with this
      tseslint.configs.recommendedTypeChecked,
      // Alternatively, use this for stricter rules
      tseslint.configs.strictTypeChecked,
      // Optionally, add this for stylistic rules
      tseslint.configs.stylisticTypeChecked,

      // Other configs...
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```

You can also install [eslint-plugin-react-x](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-x) and [eslint-plugin-react-dom](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-dom) for React-specific lint rules:

```js
// eslint.config.js
import reactX from 'eslint-plugin-react-x'
import reactDom from 'eslint-plugin-react-dom'

export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...
      // Enable lint rules for React
      reactX.configs['recommended-typescript'],
      // Enable lint rules for React DOM
      reactDom.configs.recommended,
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```
# aspire-fitness-frontend
