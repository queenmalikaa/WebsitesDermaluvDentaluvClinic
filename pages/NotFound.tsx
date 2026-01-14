
import React from 'react';
import { Link } from 'react-router-dom';

const NotFound: React.FC = () => {
  return (
    <div className="flex items-center justify-center min-h-[60vh] bg-brand-secondary">
      <div className="text-center">
        <h1 className="text-9xl font-bold text-brand-primary">404</h1>
        <p className="text-2xl md:text-3xl font-light text-gray-800 mt-4">
          Sorry, the page you're looking for cannot be found.
        </p>
        <p className="mt-4 text-gray-500">
          It might have been removed, had its name changed, or is temporarily unavailable.
        </p>
        <Link
          to="/"
          className="inline-block mt-8 px-8 py-3 bg-brand-primary text-white rounded-full hover:bg-opacity-90 transition-colors font-semibold"
        >
          Go to Homepage
        </Link>
      </div>
    </div>
  );
};

export default NotFound;