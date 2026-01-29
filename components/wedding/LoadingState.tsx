import React from 'react';

interface LoadingStateProps {
  message?: string;
}

export function LoadingState({ message = "Loading your invitation..." }: LoadingStateProps) {
  return (
    <div className="min-h-screen bg-linear-to-br from-rose-50 via-white to-pink-50 flex items-center justify-center">
      <div className="text-center">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-rose-600 mb-4 mx-auto"></div>
        <p className="text-gray-600">{message}</p>
      </div>
    </div>
  );
}