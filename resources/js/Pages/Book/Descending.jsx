import React from 'react';
import AppLayout from '../../Layouts/AppLayout';
import DisplayBook from '../../Components/DisplayBook';

const Descending = ({ books }) => {
  return (
    <AppLayout>
      <div className="max-w-3xl mx-auto">
        <h2 className="text-2xl font-bold mb-4">Books - Descending Price Order</h2>
        {books.length > 0 ? (
          books.map(book => (
            <DisplayBook
              key={book.id}
              title={book.title}
              author={book.author}
              price={book.price}
            />
          ))
        ) : (
          <p>No books available.</p>
        )}
      </div>
    </AppLayout>
  );
};

export default Descending;
