import React from 'react';
import { Link } from 'react-router-dom';
import usePageMeta from '../hooks/usePageMeta';

const NotFound = () => {
  usePageMeta('Page not found');

  return (
    <div className="min-h-[60vh] flex flex-col items-center justify-center text-center px-4 py-20">
      <p className="text-sm font-semibold text-brand-primary">404</p>
      <h1 className="mt-2 text-3xl font-bold text-brand-dark">Page not found</h1>
      <p className="mt-3 text-gray-600">The page you are looking for doesn't exist or has moved.</p>
      <Link
        to="/"
        className="mt-8 px-6 py-3 bg-brand-primary text-white font-semibold rounded-lg hover:bg-brand-hover transition-colors"
      >
        Back to home
      </Link>
    </div>
  );
};

export default NotFound;
