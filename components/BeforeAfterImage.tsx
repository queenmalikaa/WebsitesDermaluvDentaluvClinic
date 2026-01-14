import React from 'react';
import type { BeforeAfterEntry as BeforeAfterImageType } from '../types';

interface BeforeAfterImageProps {
  image: BeforeAfterImageType;
  onClick: () => void;
}

const BeforeAfterImage: React.FC<BeforeAfterImageProps> = ({ image, onClick }) => {
  return (
    <div
      className="relative rounded-lg overflow-hidden cursor-pointer group shadow-lg"
      onClick={onClick}
    >
      <img
        src={image.beforeUrl}
        alt={`Before - ${image.treatmentName}`}
        className="w-full h-full object-cover transition-opacity duration-500 ease-in-out group-hover:opacity-0"
        loading="lazy"
      />
      <img
        src={image.afterUrl}
        alt={`After - ${image.treatmentName}`}
        className="w-full h-full object-cover absolute top-0 left-0 opacity-0 transition-opacity duration-500 ease-in-out group-hover:opacity-100"
        loading="lazy"
      />
      <div className="absolute inset-0 bg-black bg-opacity-30 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
        <div className="text-center text-white p-4">
          <p className="font-semibold text-lg">{image.treatmentName}</p>
          <p className="text-sm font-light">Click to enlarge</p>
        </div>
      </div>
      <div className="absolute top-2 left-2 bg-white/80 text-brand-dark px-3 py-1 rounded-full text-xs font-bold uppercase transition-opacity duration-500 group-hover:opacity-0">
        Before
      </div>
      <div className="absolute top-2 left-2 bg-brand-primary/80 text-white px-3 py-1 rounded-full text-xs font-bold uppercase opacity-0 transition-opacity duration-500 group-hover:opacity-100">
        After
      </div>
    </div>
  );
};

export default BeforeAfterImage;