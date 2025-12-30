import { useEffect } from 'react';
import Header from './components/Header';
import Dashboard from './pages/Dashboard';
import { useFitnessData } from './hooks/useFitnessData';
import type { User, Workout } from './types';
import './App.css';

function App() {
  const { user, workouts, loadUser, loadWorkouts } = useFitnessData();

  // Initialize with sample data
  useEffect(() => {
    // Sample user data
    const sampleUser: User = {
      id: '1',
      name: 'Alex Johnson',
      email: 'alex@example.com',
      age: 28,
      weight: 75,
      height: 175,
      fitnessGoal: 'muscle-gain',
      createdAt: new Date('2024-01-15'),
    };

    // Sample workout data
    const sampleWorkouts: Workout[] = [
      {
        id: '1',
        userId: '1',
        date: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000),
        name: 'Morning Cardio Run',
        description: 'Steady-state running session',
        sets: [
          {
            id: '1',
            exercise: {
              id: '1',
              name: 'Running',
              category: 'cardio',
              description: 'Outdoor running',
              muscleGroups: ['legs'],
              difficulty: 'intermediate',
              caloriesBurned: 600,
            },
            duration: 30 * 60,
            distance: 5,
          },
        ],
        totalDuration: 30,
        totalCalories: 300,
        notes: 'Great morning run!',
      },
      {
        id: '2',
        userId: '1',
        date: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
        name: 'Upper Body Strength',
        description: 'Chest, shoulders, and triceps',
        sets: [
          {
            id: '2',
            exercise: {
              id: '2',
              name: 'Bench Press',
              category: 'strength',
              description: 'Barbell bench press',
              muscleGroups: ['chest', 'shoulders', 'triceps'],
              difficulty: 'intermediate',
            },
            reps: 10,
            weight: 80,
          },
          {
            id: '3',
            exercise: {
              id: '3',
              name: 'Pull-ups',
              category: 'strength',
              description: 'Bodyweight pull-ups',
              muscleGroups: ['back', 'biceps'],
              difficulty: 'intermediate',
            },
            reps: 8,
          },
        ],
        totalDuration: 60,
        totalCalories: 250,
        notes: 'Felt strong today',
      },
      {
        id: '3',
        userId: '1',
        date: new Date(Date.now() - 4 * 24 * 60 * 60 * 1000),
        name: 'Full Body Workout',
        description: 'Mixed cardio and strength',
        sets: [
          {
            id: '4',
            exercise: {
              id: '4',
              name: 'Deadlifts',
              category: 'strength',
              description: 'Barbell deadlifts',
              muscleGroups: ['back', 'legs', 'glutes'],
              difficulty: 'advanced',
            },
            reps: 6,
            weight: 120,
          },
        ],
        totalDuration: 45,
        totalCalories: 280,
      },
    ];

    loadUser(sampleUser);
    loadWorkouts(sampleWorkouts);
  }, [loadUser, loadWorkouts]);

  const handleAddWorkout = () => {
    alert('Add workout feature coming soon!');
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <Dashboard 
        user={user}
        workouts={workouts}
        onAddWorkout={handleAddWorkout}
      />
    </div>
  );
}

export default App;
