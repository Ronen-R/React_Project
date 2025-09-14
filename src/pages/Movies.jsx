import axios from 'axios';
import React, { useEffect, useState, useCallback } from 'react';
import MovieItem from '../components/MovieItem';

export default function Movies() {
  const [list, setList] = useState([]);
  const [query, setQuery] = useState('black');

  const doApi = useCallback(async () => {
    if (query.trim() === '') return;

    const url = `https://www.omdbapi.com/?s=${query}&apikey=5a292f28`;
    try {
      const resp = await axios.get(url);
      if (resp.data.Search) {
        const uniqueList = [];
        const ids = {};
        resp.data.Search.forEach(movie => {
          if (!ids[movie.imdbID]) {
            ids[movie.imdbID] = true;
            uniqueList.push(movie);
          }
        });
        setList(uniqueList);
      } else {
        setList([]);
      }
    } catch (err) {
      console.log("API error:", err);
    }
  }, [query]); 

  useEffect(() => {
    doApi();
  }, [doApi]); 

  return (
    <div className='container'>
      <h2 className='mt-4'>Search Movies</h2>
      <div className='mb-3'>
        <input
          type="text"
          className='form-control'
          placeholder='Enter movie title...'
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <button className='btn btn-primary mt-2' onClick={doApi}>Search</button>
      </div>
      <div className='row'>
        {list.length > 0 && list.map(item => (
          <MovieItem key={item.imdbID} item={item} />
        ))}
        {list.length === 0 && <h4>No results found</h4>}
      </div>
    </div>
  );
}

