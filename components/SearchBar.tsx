
import React, { useEffect, useRef } from 'react';

interface SearchBarProps {
    query: string;
    onQueryChange: (query: string) => void;
}

const SearchBar: React.FC<SearchBarProps> = ({ query, onQueryChange }) => {
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    // Automatically focus the input when the search bar becomes visible.
    inputRef.current?.focus();
  }, []);

  return (
    <div className="relative w-full">
      <input
        ref={inputRef}
        type="search"
        value={query}
        onChange={(e) => onQueryChange(e.target.value)}
        placeholder="Cari treatment, produk, atau masalah kulit..."
        className="w-full h-16 pl-6 pr-16 text-xl bg-gray-100 border-2 border-transparent rounded-full focus:outline-none focus:ring-2 focus:ring-brand-primary focus:border-transparent transition-colors placeholder-gray-400"
        aria-label="Search"
      />
      <div className="absolute top-0 right-0 h-16 w-16 flex items-center justify-center text-gray-500" aria-hidden="true">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
        </svg>
      </div>
    </div>
  );
};

export default SearchBar;