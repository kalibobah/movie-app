import React, { useEffect } from 'react'
import Search from './components/Search'
import { useState } from 'react'
import Spinner from './components/Spinner';
import Card from './components/Card';
import {useDebounce} from 'react-use';
import { updateSearchCount, getTrendingMovies } from './appwrite.js';


// const API_KEY = import.meta.env.VITE_TMDB_API_KEY;
const BASE_URL = 'https://api.themoviedb.org/3';


function App() {
  const [searchTerm, setSearchTerm] = useState('');
  const [errorMessage, setErrorMessage] = useState('');
  const [movieList, setMovieList] = useState([]);
  const [loading, setLoading] = useState(false);
  const [debouncedSearchTerm, setDebouncedSearchTerm] = useState("");
  const [trendingMovies, setTrendingMovies] = useState([]);

  useDebounce(
    () => {
      setDebouncedSearchTerm(searchTerm);
    },
    500,
    [searchTerm]
  );

  const fetchMovies = async (query = "") => 
  {
    setLoading(true);
    setErrorMessage('');
    try 
    {
      const endpoint = query ? `${BASE_URL}/search/movie?api_key=0e5e545727a0c12040dd37321a3e74f0&query=${encodeURIComponent(query)}` 
      : `${BASE_URL}/discover/movie?sort_by=popularity.desc&api_key=0e5e545727a0c12040dd37321a3e74f0`;
      const response = await fetch(endpoint);


      if (!response.ok) throw new Error('Failed to fetch movies');
      
      const data = await response.json();

      if(data.response === "False") 
      {
        setErrorMessage(data.error || 'No movies found');
        setMovieList([]);
        return;
      }

      setMovieList(data.results || []);

      if(query && data.results.length > 0)
      {
        const movie = data.results[0];
        await updateSearchCount(query, movie);
      }

    } 
    catch (error) 
    {
      console.error('Error fetching movies:', error);
      setErrorMessage('Failed to fetch movies. Please try again later.');
    }

    finally
    {
      setLoading(false);
    }
  }

  const loadTrendingMovies = async () => 
    {
      try {
        const threndingMovies = await getTrendingMovies();

        setTrendingMovies(threndingMovies);
      } catch (error) {
        console.log(error)
      }
    }

  useEffect( (effect) => 
    {
      fetchMovies(debouncedSearchTerm);
    }, [debouncedSearchTerm]);


  useEffect( (effect) =>
    {
      loadTrendingMovies();
    }, []);
  return (
    <main>  
      <div className="pattern" />

        <div className="wrapper">
          <header>
            <h1>
              <img src="./hero-img.png" alt="Hero Banner" />
              Find <span className='text-gradient'>Movies</span>You'll Enjoy Without Hussle
            </h1>
          <Search searchTerm={searchTerm} setSearchTerm={setSearchTerm} />
          </header>

          {trendingMovies.length > 0 && (
            <section className="trending">
              <h2>
                Trending Movies
              </h2>
              <ul>
              {trendingMovies.map((movie, index) => (
                <li key={movie.$id}>
                  <p>{index + 1}</p>
                  <img src={movie.poster_url} alt={movie.title} />
                </li>
              ))}
            </ul>
              </section>)}

          <section className="all-movies">

            <h2 className='mt-[20px]'>
              All movies
            </h2>
            {loading ? (
              <Spinner />
            ) : errorMessage ? (
              <p className="text-red-500">{errorMessage}</p>
            ) : 
            (
              <ul>
                {movieList.map( (movie) => 
                  (
                    <Card key={movie.id} movie={movie} />
                  ))}
              </ul>
            ) }
          </section>

        </div>
    </main>
  )
}

export default App