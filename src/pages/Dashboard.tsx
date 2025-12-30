import { useState } from 'react';
import type { User, Workout, UserStatistics } from '../types';
import UserProfile from '../components/UserProfile';
import StatsOverview from '../components/StatsOverview';
import WorkoutList from '../components/WorkoutList';
import Card from '../components/Card';
import Button from '../components/Button';
import { calculateUserStatistics } from '../utils/statistics';

interface DashboardProps {
  user: User | null;
  workouts: Workout[];
  onAddWorkout?: () => void;
}

export default function Dashboard({ user, workouts, onAddWorkout }: DashboardProps) {
  const [showAllWorkouts, setShowAllWorkouts] = useState(false);

  if (!user) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Welcome to Aspire Fitness</h2>
          <p className="text-gray-600 text-lg mb-8">Create a profile to get started tracking your workouts</p>
          <Button size="lg">Get Started</Button>
        </div>
      </div>
    );
  }

  const statistics: UserStatistics = calculateUserStatistics(user.id, workouts);
  const recentWorkouts = showAllWorkouts ? workouts : workouts.slice(0, 5);

  return (
    <main className="bg-gray-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <UserProfile user={user} />

      <div className="mb-8">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-gray-900">Your Statistics</h2>
        </div>
        <StatsOverview statistics={statistics} />
      </div>

      <div className="mb-8">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-gray-900">Recent Workouts</h2>
          <Button onClick={onAddWorkout} size="sm">
            + Add Workout
          </Button>
        </div>
        <WorkoutList workouts={recentWorkouts} />
        {workouts.length > 5 && !showAllWorkouts && (
          <div className="mt-4 text-center">
            <button
              onClick={() => setShowAllWorkouts(true)}
              className="text-blue-600 hover:text-blue-800 font-semibold"
            >
              View all {workouts.length} workouts →
            </button>
          </div>
        )}
      </div>

      <Card title="Quick Tips" subtitle="Get the most out of your fitness journey">
        <div className="space-y-3">
          <p className="text-gray-600">✓ Log your workouts consistently to build a streak</p>
          <p className="text-gray-600">✓ Mix cardio with strength training for balanced fitness</p>
          <p className="text-gray-600">✓ Track your progress with regular measurements</p>
          <p className="text-gray-600">✓ Set realistic goals and celebrate milestones</p>
        </div>
      </Card>
      </div>
    </main>
  );
}
