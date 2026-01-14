
import React from 'react';

interface StatCardProps {
  title: string;
  value: string | number;
  icon: React.ReactNode;
}

const StatCard: React.FC<StatCardProps> = ({ title, value, icon }) => {
  return (
    <div className="flex items-center p-5 bg-white dark:bg-slate-800 rounded-lg shadow-sm transition-all hover:shadow-md hover:-translate-y-1">
      <div className="flex flex-shrink-0 items-center justify-center h-16 w-16 rounded-full bg-brand-primary/10 text-brand-primary">
        {icon}
      </div>
      <div className="ml-5">
        <p className="text-2xl font-bold text-brand-dark dark:text-slate-100">{value}</p>
        <p className="text-sm text-gray-500 dark:text-slate-400">{title}</p>
      </div>
    </div>
  );
};

export default StatCard;