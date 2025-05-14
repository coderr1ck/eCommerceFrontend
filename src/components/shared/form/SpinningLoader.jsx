import React from 'react';
const Loader = ({
  size = 'w-6 h-6',
  color = 'border-white'
}) => {
  return (
    <div className={`flex justify-center items-center`}>
      <div
        className={`animate-spin rounded-full border-4 ${color} border-t-transparent ${size}`}
      />
    </div>
  );
};

export default Loader;
