// NotFound.jsx
import React from 'react';
import ErrorState from '../components/shared/ErrorState';

const NotFound = () => {
  return <div className="mx-auto flex min-h-screen max-w-3xl items-center px-5"><ErrorState title="Page not found" message="That page may have moved, or the address may be incorrect." /></div>;
};

export default NotFound;
