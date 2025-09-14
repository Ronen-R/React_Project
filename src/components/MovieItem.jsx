import React from 'react';
import { Link } from 'react-router-dom';

export default function MovieItem({ item }) {
  let poster = item.Poster;
  if (poster === 'N/A') {
    poster = 'https://via.placeholder.com/150x220?text=No+Image';
  }

  return (
    <div className='col-md-6 col-lg-4 mb-4'>
      <div className='border p-3 h-100 d-flex flex-column'>
        <img
          src={poster}
          alt={item.Title}
          className='mb-2'
          style={{ width: '100%', height: 'auto', objectFit: 'cover' }}
        />
        <h5>{item.Title}</h5>
        <div>Year: {item.Year}</div>
        <Link to={`/movies/${item.imdbID}`} className='btn btn-dark mt-auto'>More Info</Link>
      </div>
    </div>
  );
}