import React from 'react';
import { Link } from 'react-router-dom';

export default function Page404() {
  return (
    <div className='container text-center mt-5'>
      <h2 className='text-danger'>404 - Page Not Found</h2>
      <Link to="/" className='btn btn-primary mt-3'>Go to Home</Link>
    </div>
  );
}
