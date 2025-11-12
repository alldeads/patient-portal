import React from 'react';

interface CardProps {
  children: React.ReactNode;
  onClick?: () => void;
  hover?: boolean;
  className?: string;
}

const Card: React.FC<CardProps> = ({ 
  children, 
  onClick, 
  hover = false,
  className = '' 
}) => {
  const baseClasses = 'bg-white shadow rounded-lg border border-gray-200';
  const hoverClasses = hover ? 'hover:shadow-md transition-shadow cursor-pointer' : '';
  const clickClasses = onClick ? 'cursor-pointer' : '';

  return (
    <div 
      className={`${baseClasses} ${hoverClasses} ${clickClasses} ${className}`}
      onClick={onClick}
    >
      {children}
    </div>
  );
};

export default React.memo(Card);