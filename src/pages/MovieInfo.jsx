import axios from 'axios';
import React, { useEffect, useState, useCallback } from 'react';
import { Link, useParams } from 'react-router-dom';

export default function MovieInfo() {
  const [item, setItem] = useState({});
  const [loading, setLoading] = useState(false);
  const params = useParams();

  const doApi = useCallback(async () => {
    const url = `https://www.omdbapi.com/?i=${params.id}&apikey=5a292f28`;
    try {
      setLoading(true);
      const resp = await axios.get(url);
      setItem(resp.data);
      setLoading(false);
    } catch (err) {
      console.log("API error:", err);
    }
  }, [params.id]); 

  useEffect(() => {
    doApi();
  }, [doApi]); 

  if (!item.Title && !loading) {
    return (
      <div className='container text-center'>
        <h2 className='text-danger'>Movie not found</h2>
        <Link to="/movies" className='btn btn-secondary mt-3'>Back to Movies</Link>
      </div>
    );
  }

  return (
    <div className='container text-center col-lg-6'>
      {loading && <h2 className='text-danger'>Loading...</h2>}
      <h2>{item.Title}</h2>
      <img src={item.Poster} alt={item.Title} className='w-50 mb-3' />
      <p>{item.Plot}</p>
      <div><strong>Year:</strong> {item.Year}</div>
      <div><strong>Rating:</strong> {item.imdbRating}</div>
      <div><strong>Runtime:</strong> {item.Runtime}</div>
      <div><strong>Genre:</strong> {item.Genre}</div>
      <div><strong>Actors:</strong> {item.Actors}</div>
      <Link to="/movies" className='btn btn-danger mt-3'>Back to list</Link>
    </div>
  );
}

