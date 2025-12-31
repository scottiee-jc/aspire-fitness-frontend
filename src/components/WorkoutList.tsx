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
    <div style={{ overflowX: 'auto', background: 'transparent' }}>
      <table style={{ width: '100%', borderCollapse: 'collapse', minWidth: 800 }} aria-label="Workouts table">
        <thead>
          <tr style={{ background: 'linear-gradient(90deg, #2563eb, #1e40af)', color: '#ffffff' }}>
            <th style={{ textAlign: 'left', padding: '12px 16px', fontSize: '14px', fontWeight: 600 }}>Name</th>
            <th style={{ textAlign: 'left', padding: '12px 16px', fontSize: '14px', fontWeight: 600 }}>Date</th>
            <th style={{ textAlign: 'right', padding: '12px 16px', fontSize: '14px', fontWeight: 600 }}>Duration</th>
            <th style={{ textAlign: 'right', padding: '12px 16px', fontSize: '14px', fontWeight: 600 }}>Calories</th>
            <th style={{ textAlign: 'center', padding: '12px 16px', fontSize: '14px', fontWeight: 600 }}>Exercises</th>
            <th style={{ textAlign: 'center', padding: '12px 16px', fontSize: '14px', fontWeight: 600 }}>Actions</th>
          </tr>
        </thead>
        <tbody>
          {workouts.map((workout) => (
            <tr key={workout.id} style={{ background: '#ffffff', borderBottom: '1px solid #eef2f7', cursor: onWorkoutClick ? 'pointer' : 'default' }} onClick={() => onWorkoutClick?.(workout)}>
              <td style={{ padding: '12px 16px', verticalAlign: 'middle' }}>
                <div style={{ fontSize: '16px', fontWeight: 600, color: '#0f172a' }}>{workout.name}</div>
                {workout.description && <div style={{ fontSize: '12px', color: '#6b7280', marginTop: 4 }}>{workout.description}</div>}
              </td>
              <td style={{ padding: '12px 16px', verticalAlign: 'middle', color: '#334155' }}>{formatDate(workout.date)}</td>
              <td style={{ padding: '12px 16px', verticalAlign: 'middle', textAlign: 'right', color: '#1e3a8a', fontWeight: 700 }}>{workout.totalDuration} min</td>
              <td style={{ padding: '12px 16px', verticalAlign: 'middle', textAlign: 'right', color: '#065f46', fontWeight: 700 }}>{workout.totalCalories}</td>
              <td style={{ padding: '12px 16px', verticalAlign: 'middle', textAlign: 'center', color: '#6b21a8', fontWeight: 700 }}>{workout.sets.length}</td>
              <td style={{ padding: '12px 16px', verticalAlign: 'middle', textAlign: 'center' }}>
                {onDeleteClick && (
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onDeleteClick(workout.id);
                    }}
                    style={{ padding: '6px 10px', fontSize: 13, color: '#ef4444', background: 'transparent', border: '1px solid rgba(239,68,68,0.08)', borderRadius: 8, cursor: 'pointer' }}
                  >
                    Delete
                  </button>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
