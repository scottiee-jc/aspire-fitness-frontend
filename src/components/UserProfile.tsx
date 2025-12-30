import type { User } from '../types';

interface UserProfileProps {
  user: User;
  onEditClick?: () => void;
}

export default function UserProfile({ user, onEditClick }: UserProfileProps) {
  const bmi = (user.weight / ((user.height / 100) ** 2)).toFixed(1);

  return (
    <div className="bg-white rounded-lg shadow-md p-6 mb-6">
      <div className="flex justify-between items-start mb-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">{user.name}</h1>
          <p className="text-gray-600 mt-1">{user.email}</p>
        </div>
        {onEditClick && (
          <button
            onClick={onEditClick}
            className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition"
          >
            Edit Profile
          </button>
        )}
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-gray-50 p-4 rounded-md">
          <p className="text-sm font-semibold text-gray-600">Age</p>
          <p className="text-2xl font-bold text-gray-900">{user.age}</p>
        </div>
        <div className="bg-gray-50 p-4 rounded-md">
          <p className="text-sm font-semibold text-gray-600">Weight</p>
          <p className="text-2xl font-bold text-gray-900">{user.weight} kg</p>
        </div>
        <div className="bg-gray-50 p-4 rounded-md">
          <p className="text-sm font-semibold text-gray-600">Height</p>
          <p className="text-2xl font-bold text-gray-900">{user.height} cm</p>
        </div>
        <div className="bg-gray-50 p-4 rounded-md">
          <p className="text-sm font-semibold text-gray-600">BMI</p>
          <p className="text-2xl font-bold text-gray-900">{bmi}</p>
        </div>
      </div>

      <div className="mt-4">
        <p className="text-sm font-semibold text-gray-600">Fitness Goal</p>
        <span className="inline-block mt-2 px-4 py-2 bg-green-100 text-green-800 rounded-full text-sm font-medium capitalize">
          {user.fitnessGoal.replace('-', ' ')}
        </span>
      </div>
    </div>
  );
}
