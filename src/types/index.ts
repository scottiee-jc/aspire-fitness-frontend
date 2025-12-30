// User types
export interface User {
  id: string;
  name: string;
  email: string;
  age: number;
  weight: number; // in kg
  height: number; // in cm
  fitnessGoal: 'weight-loss' | 'muscle-gain' | 'endurance' | 'strength';
  createdAt: Date;
}

// Exercise types
export interface Exercise {
  id: string;
  name: string;
  category: 'cardio' | 'strength' | 'flexibility' | 'sports';
  description: string;
  muscleGroups: string[];
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  caloriesBurned?: number; // per hour
}

// Workout types
export interface WorkoutSet {
  id: string;
  exercise: Exercise;
  reps?: number;
  weight?: number; // in kg
  duration?: number; // in seconds
  distance?: number; // in km
}

export interface Workout {
  id: string;
  userId: string;
  date: Date;
  name: string;
  description?: string;
  sets: WorkoutSet[];
  totalDuration: number; // in minutes
  totalCalories: number;
  notes?: string;
}

// Progress types
export interface ProgressMetric {
  id: string;
  userId: string;
  date: Date;
  weight: number;
  bodyFat?: number; // percentage
  muscleWeight?: number; // in kg
}

export interface WorkoutHistory {
  date: Date;
  totalWorkouts: number;
  totalCalories: number;
  totalDuration: number;
}

// Statistics types
export interface UserStatistics {
  userId: string;
  totalWorkouts: number;
  totalCalories: number;
  totalDuration: number; // in minutes
  averageWorkoutsPerWeek: number;
  currentStreak: number; // in days
  longestStreak: number; // in days
  favoriteExercise: Exercise | null;
  recentProgress: ProgressMetric[];
}
