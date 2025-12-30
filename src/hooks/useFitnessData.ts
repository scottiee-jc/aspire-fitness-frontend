import { useState, useCallback } from 'react';
import type { User, Workout } from '../types';

export function useFitnessData() {
  const [user, setUser] = useState<User | null>(null);
  const [workouts, setWorkouts] = useState<Workout[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const loadUser = useCallback((userData: User) => {
    setUser(userData);
    setError(null);
  }, []);

  const loadWorkouts = useCallback((workoutData: Workout[]) => {
    setWorkouts(workoutData);
    setError(null);
  }, []);

  const addWorkout = useCallback((workout: Workout) => {
    setWorkouts(prev => [workout, ...prev]);
  }, []);

  const updateWorkout = useCallback((workoutId: string, updatedWorkout: Workout) => {
    setWorkouts(prev =>
      prev.map(w => (w.id === workoutId ? updatedWorkout : w))
    );
  }, []);

  const deleteWorkout = useCallback((workoutId: string) => {
    setWorkouts(prev => prev.filter(w => w.id !== workoutId));
  }, []);

  const updateUser = useCallback((userData: User) => {
    setUser(userData);
  }, []);

  const setLoadingState = useCallback((loading: boolean) => {
    setIsLoading(loading);
  }, []);

  const setErrorState = useCallback((errorMessage: string | null) => {
    setError(errorMessage);
  }, []);

  return {
    user,
    workouts,
    isLoading,
    error,
    loadUser,
    loadWorkouts,
    addWorkout,
    updateWorkout,
    deleteWorkout,
    updateUser,
    setLoadingState,
    setErrorState,
  };
}
