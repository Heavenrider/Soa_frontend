import React from 'react';

interface AlertBadgeProps {
  type: 'breached' | 'ok';
  message: string;
}

const AlertBadge: React.FC<AlertBadgeProps> = ({ type, message }) => {
  const bgColor = type === 'breached' ? 'bg-red-100' : 'bg-green-100';
  const textColor = type === 'breached' ? 'text-red-800' : 'text-green-800';

  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${bgColor} ${textColor}`}>
      {message}
    </span>
  );
};

export default AlertBadge;
