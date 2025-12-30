import type { Workout } from '../types';
import { formatDate } from '../utils/formatters';

interface WorkoutListProps {
  workouts: Workout[];
  onWorkoutClick?: (workout: Workout) => void;
  onDeleteClick?: (workoutId: string) => void;
}

export default function WorkoutList({ 
  workouts, 
  onWorkoutClick, 
  onDeleteClick 
}: WorkoutListProps) {
  if (workouts.length === 0) {
    return (
      <div className="bg-white rounded-lg shadow-md p-8 text-center">
        <p className="text-gray-600 text-lg">No workouts found. Start your fitness journey!</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {workouts.map((workout) => (
        <div
          key={workout.id}
          className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition cursor-pointer"
          onClick={() => onWorkoutClick?.(workout)}
        >
          <div className="flex justify-between items-start mb-4">
            <div>
              <h3 className="text-xl font-semibold text-gray-900">{workout.name}</h3>
              <p className="text-sm text-gray-600 mt-1">{formatDate(workout.date)}</p>
            </div>
            {onDeleteClick && (
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  onDeleteClick(workout.id);
                }}
                className="px-3 py-1 text-red-600 hover:bg-red-50 rounded-md transition text-sm font-medium"
              >
                Delete
              </button>
            )}
          </div>

          {workout.description && (
            <p className="text-gray-600 text-sm mb-3">{workout.description}</p>
          )}

          <div className="grid grid-cols-3 gap-4 mb-4">
            <div className="bg-blue-50 p-3 rounded-md">
              <p className="text-xs font-semibold text-blue-600">DURATION</p>
              <p className="text-lg font-bold text-blue-900 mt-1">{workout.totalDuration} min</p>
            </div>
            <div className="bg-green-50 p-3 rounded-md">
              <p className="text-xs font-semibold text-green-600">CALORIES</p>
              <p className="text-lg font-bold text-green-900 mt-1">{workout.totalCalories}</p>
            </div>
            <div className="bg-purple-50 p-3 rounded-md">
              <p className="text-xs font-semibold text-purple-600">EXERCISES</p>
              <p className="text-lg font-bold text-purple-900 mt-1">{workout.sets.length}</p>
            </div>
          </div>

          {workout.notes && (
            <p className="text-sm text-gray-600 bg-gray-50 p-2 rounded">{workout.notes}</p>
          )}
        </div>
      ))}
    </div>
  );
}
