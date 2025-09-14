import React from 'react';
import Movies from './Movies';

export default function Home() {
  return (
    <div className='Home container'>
      <h1 className='mt-4'> Welcome to My VOD</h1>
      <p>Browse through a collection of movies. Search by title and explore details like cast, runtime, and storyline.</p>
      <Movies />
    </div>
  );
}

