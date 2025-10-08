import React from "react";

const EmptyCard = ({ imgSrc, message }) => {
  return (
    <div className="flex flex-col items-center justify-center mt-20 text-center">
      <img src={imgSrc} alt="No notes" className="w-64 rounded-lg shadow-md" />
      <p className="w-3/4 text-sm font-medium text-gray-600 mt-5 leading-6">
        {message}
      </p>
    </div>
  );
};

export default EmptyCard;
