// resources/js/components/DisplayBook.jsx
import React from 'react';

const DisplayBook = ({ title, author, price }) => {
  return (
    <div className="bg-white shadow rounded p-4 mb-4">
      <h3 className="text-xl font-semibold">{title}</h3>
      <p className="text-gray-700">Author: {author}</p>
      <p className="text-gray-900 font-bold">Price: ${price}</p>
    </div>
  );
};

export default DisplayBook;
