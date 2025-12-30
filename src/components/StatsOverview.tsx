import type { UserStatistics } from '../types';

interface StatsOverviewProps {
  statistics: UserStatistics;
}

export default function StatsOverview({ statistics }: StatsOverviewProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-lg shadow-md p-6 text-white">
        <p className="text-sm font-semibold opacity-90">Total Workouts</p>
        <p className="text-4xl font-bold mt-2">{statistics.totalWorkouts}</p>
        <p className="text-xs opacity-75 mt-2">All time</p>
      </div>

      <div className="bg-gradient-to-br from-green-500 to-green-600 rounded-lg shadow-md p-6 text-white">
        <p className="text-sm font-semibold opacity-90">Calories Burned</p>
        <p className="text-4xl font-bold mt-2">{statistics.totalCalories.toLocaleString()}</p>
        <p className="text-xs opacity-75 mt-2">Total</p>
      </div>

      <div className="bg-gradient-to-br from-purple-500 to-purple-600 rounded-lg shadow-md p-6 text-white">
        <p className="text-sm font-semibold opacity-90">Total Duration</p>
        <p className="text-4xl font-bold mt-2">{Math.round(statistics.totalDuration / 60)}h</p>
        <p className="text-xs opacity-75 mt-2">Hours</p>
      </div>

      <div className="bg-gradient-to-br from-orange-500 to-orange-600 rounded-lg shadow-md p-6 text-white">
        <p className="text-sm font-semibold opacity-90">Weekly Average</p>
        <p className="text-4xl font-bold mt-2">{statistics.averageWorkoutsPerWeek.toFixed(1)}</p>
        <p className="text-xs opacity-75 mt-2">Workouts per week</p>
      </div>

      <div className="bg-gradient-to-br from-red-500 to-red-600 rounded-lg shadow-md p-6 text-white">
        <p className="text-sm font-semibold opacity-90">Current Streak</p>
        <p className="text-4xl font-bold mt-2">{statistics.currentStreak}</p>
        <p className="text-xs opacity-75 mt-2">Days in a row</p>
      </div>

      <div className="bg-gradient-to-br from-indigo-500 to-indigo-600 rounded-lg shadow-md p-6 text-white">
        <p className="text-sm font-semibold opacity-90">Longest Streak</p>
        <p className="text-4xl font-bold mt-2">{statistics.longestStreak}</p>
        <p className="text-xs opacity-75 mt-2">Days</p>
      </div>
    </div>
  );
}
