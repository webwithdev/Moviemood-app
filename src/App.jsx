import React, { useState, useEffect } from 'react';
import Search from './components/Search';
import Moviecard from './components/Moviecard';
import Loader from './components/Loader';
import { getTrendingMovies, updateSearchcount } from './appwrite';

const API_KEY = import.meta.env.VITE_OMDB_API_KEY;

const App = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [movieList, setMovieList] = useState([]);
  const [trendingMovies, setTrendingMovies] = useState([])
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  const fetchMovies = async (query) => {
    setIsLoading(true);
    setErrorMessage('');

    try {
      // Step 1: search for movies
      const searchUrl =
        query && query.trim() !== ''
          ? `https://www.omdbapi.com/?apikey=${API_KEY}&s=${encodeURIComponent(query)}`
          : `https://www.omdbapi.com/?apikey=${API_KEY}&s=avengers`;

      const searchRes = await fetch(searchUrl);
      const searchData = await searchRes.json();

      if (searchData.Response === "True") {
        // Step 2: fetch full details for each movie
        const detailsPromises = searchData.Search.map(movie =>
          fetch(`https://www.omdbapi.com/?apikey=${API_KEY}&i=${movie.imdbID}&plot=full`)
            .then(res => res.json())
        );

        const fullDetails = await Promise.all(detailsPromises);
        setMovieList(fullDetails);
      } else {
        setMovieList([]);
        setErrorMessage(searchData.Error || "No movies found");
      }
      if (query && searchData.Search && searchData.Search.length > 0) {
  await updateSearchcount(query, searchData.Search[0]);
}
    } catch (error) {
      console.error(error);
      setErrorMessage("Error fetching movies. Please try again later.");
      setMovieList([]);
    } finally {
      setIsLoading(false);
    }
  };
const loadtrendingMovies= async()=>{
  try{
    const movies=await getTrendingMovies();
    setTrendingMovies(movies);
  }
  catch(error){
    console.error(`Error fetching trending movies ${error}`)
  }
}
  useEffect(() => {
    const delayDebounce = setTimeout(() => {
      fetchMovies(searchTerm);
    }, 700);

    return () => clearTimeout(delayDebounce);
  }, [searchTerm]);
  useEffect(()=>{
    loadtrendingMovies();
  }, [])

  return (

    <div className="pattern">
      <div className="wrapper">
        <header className="mt-4">
          <img src="https://moodflix-sandy.vercel.app/hero.png" alt="Hero Banner" />
          <h1 className="md:text-6xl max-md:text-3xl">
            Find <span className="text-gradient">Movies</span> You'll Enjoy Without the Hassle
          </h1>
          <Search searchTerm={searchTerm} setSearchTerm={setSearchTerm} />
        </header>
        {searchTerm===""?
       (trendingMovies.length>0 &&(
         <section className='trending w-screen'>
<h2>Trending Movies</h2>
<ul className=' z-20 md:p-5 max-sm:p-0'>
  {trendingMovies.map((movie, index)=>{
  return( <li className='hover:scale-200 ease-out duration-100 transition-all duration-300 group-hover:blur-sm hover:!blur-none hover:z-50' key={movie.$id}>
<p>{index + 1}</p>
<img className='rounded-xl' src={movie.poster_url} alt="{movie.title}" />
    </li>)
  })}
</ul>
    </section>
       )): <p>Searching</p>} 
   
        <section className="all-movies">
          <h2 >All Movies</h2>
          {isLoading ? (
            <Loader />
          ) : errorMessage ? (
            <p className="text-red-500">{errorMessage}</p>
          ) : (
            <ul>
              {movieList.map((movie) => (
                <Moviecard key={movie.imdbID} movie={movie} />
              ))}
            </ul>
          )}
        </section>
      </div>
    </div>
  );
};

export default App;
