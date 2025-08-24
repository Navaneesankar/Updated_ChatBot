import React from 'react';

const LoadingDots: React.FC = () => {
  return (
    <div className="flex space-x-2 items-center py-2">
      <div className="w-2 h-2 rounded-full bg-blue-600 animate-pulse"></div>
      <div className="w-2 h-2 rounded-full bg-blue-600 animate-pulse" style={{ animationDelay: '0.2s' }}></div>
      <div className="w-2 h-2 rounded-full bg-blue-600 animate-pulse" style={{ animationDelay: '0.4s' }}></div>
    </div>
  );
};

export default LoadingDots;