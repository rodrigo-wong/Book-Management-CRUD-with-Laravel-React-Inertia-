import React from 'react';
import { Link } from '@inertiajs/inertia-react';

const AppLayout = ({ children }) => {
  const navLinkClass = (path) => {
    const currentUrl = window.location.pathname;
    return currentUrl === path ? 'text-blue-500 font-bold' : 'text-gray-700';
  };

  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <header className="bg-gray-800 text-white py-4 px-6">
        <h1 className="text-xl font-bold">Book Manager</h1>
      </header>

      {/* Navigation */}
      <nav className="bg-gray-100 py-2">
        <ul className="flex space-x-4 justify-center">
          <li>
            <Link href={route('books.create')} className={navLinkClass('/create')}>
              Create
            </Link>
          </li>
          <li>
            <Link href={route('books.ascending')} className={navLinkClass('/ascending')}>
              Ascending
            </Link>
          </li>
          <li>
            <Link href={route('books.descending')} className={navLinkClass('/descending')}>
              Descending
            </Link>
          </li>
        </ul>
      </nav>

      {/* Main Content */}
      <main className="flex-grow container mx-auto p-6">
        {children}
      </main>

      {/* Footer */}
      <footer className="bg-gray-800 text-white py-4 px-6 text-center">
        &copy; {new Date().getFullYear()} Book Manager. All Rights Reserved.
      </footer>
    </div>
  );
};

export default AppLayout;
