import type { Workout, UserStatistics } from '../types';

export function calculateUserStatistics(userId: string, workouts: Workout[]): UserStatistics {
  const totalWorkouts = workouts.length;
  const totalCalories = workouts.reduce((sum, w) => sum + w.totalCalories, 0);
  const totalDuration = workouts.reduce((sum, w) => sum + w.totalDuration, 0);

  // Calculate average workouts per week
  if (workouts.length === 0) {
    return {
      userId,
      totalWorkouts: 0,
      totalCalories: 0,
      totalDuration: 0,
      averageWorkoutsPerWeek: 0,
      currentStreak: 0,
      longestStreak: 0,
      favoriteExercise: null,
      recentProgress: [],
    };
  }

  const firstWorkout = new Date(
    Math.min(...workouts.map(w => new Date(w.date).getTime()))
  );
  const lastWorkout = new Date(
    Math.max(...workouts.map(w => new Date(w.date).getTime()))
  );
  const daysSpan = (lastWorkout.getTime() - firstWorkout.getTime()) / (1000 * 60 * 60 * 24);
  const weeksSpan = Math.max(daysSpan / 7, 1);
  const averageWorkoutsPerWeek = totalWorkouts / weeksSpan;

  // Calculate exercise frequency for favorite exercise
  const exerciseFrequency = new Map<string, number>();
  workouts.forEach(workout => {
    workout.sets.forEach(set => {
      const key = set.exercise.name;
      exerciseFrequency.set(key, (exerciseFrequency.get(key) || 0) + 1);
    });
  });

  const favoriteExercise = workouts.length > 0 ? workouts[0].sets[0]?.exercise || null : null;

  // Calculate streaks
  const sortedWorkouts = [...workouts].sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
  );

  let currentStreak = 0;
  let longestStreak = 0;
  let tempStreak = 1;

  for (let i = 0; i < sortedWorkouts.length; i++) {
    const current = new Date(sortedWorkouts[i].date);
    const next = sortedWorkouts[i + 1] ? new Date(sortedWorkouts[i + 1].date) : null;

    if (next) {
      const dayDiff = (current.getTime() - next.getTime()) / (1000 * 60 * 60 * 24);
      if (Math.abs(dayDiff - 1) < 1) {
        tempStreak++;
      } else {
        if (i === 0) currentStreak = tempStreak;
        longestStreak = Math.max(longestStreak, tempStreak);
        tempStreak = 1;
      }
    } else {
      if (i === 0) currentStreak = tempStreak;
      longestStreak = Math.max(longestStreak, tempStreak);
    }
  }

  return {
    userId,
    totalWorkouts,
    totalCalories,
    totalDuration,
    averageWorkoutsPerWeek,
    currentStreak,
    longestStreak,
    favoriteExercise,
    recentProgress: [],
  };
}

export function getWorkoutsForDateRange(
  workouts: Workout[],
  startDate: Date,
  endDate: Date
): Workout[] {
  return workouts.filter(workout => {
    const workoutDate = new Date(workout.date);
    return workoutDate >= startDate && workoutDate <= endDate;
  });
}
