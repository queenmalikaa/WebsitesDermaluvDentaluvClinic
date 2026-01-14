
import React from 'react';
import { Link } from 'react-router-dom';
import type { Treatment } from '../types';

interface TreatmentCardProps {
  treatment: Treatment;
}

const TreatmentCard: React.FC<TreatmentCardProps> = ({ treatment }) => {
  // Function to truncate the description to a specific word limit
  const truncateDescription = (description: string, wordLimit: number): string => {
    const words = description.split(' ');
    if (words.length > wordLimit) {
      return words.slice(0, wordLimit).join(' ') + '...';
    }
    return description;
  };

  return (
    <div className="bg-white rounded-md shadow overflow-hidden transform hover:-translate-y-2 transition-transform duration-300 flex flex-col">
      <div className="bg-gray-50">
        <img src={treatment.imageUrl} alt={treatment.name} className="w-full h-40 sm:h-48 object-cover" loading="lazy" />
      </div>
      <div className="p-6 flex flex-col flex-grow">
        <h3 className="text-xl font-serif font-bold text-brand-dark">{treatment.name}</h3>
        <p className="mt-2 text-gray-600 text-sm flex-grow">
          {truncateDescription(treatment.shortDescription, 15)}
        </p>
        <div className="mt-4 flex justify-end items-center">
          <Link
            to={`/treatments/${treatment.id}`}
            className="px-4 py-2 bg-brand-primary text-white rounded-full hover:bg-opacity-90 transition-colors text-sm font-semibold"
          >
            Details
          </Link>
        </div>
      </div>
    </div>
  );
};

export default TreatmentCard;