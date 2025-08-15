const Moviecard = ({ movie: { Title, Poster, Year, Type ,imdbRating,Language,Genre} }) => {
  return (
    <div className='movie-card'>
      <img className=' h-[85%] text-white font-bold text-3xl text-center flex text-'   src={Poster ? Poster : "xxx"} alt="No Poster Found !" />
      <div className="mt-1.5 mb-2">
        <h3>{Title}</h3>
        <div className="content font-bold text-gray-400 pb-2 flex ">
          <span className="rating"> 
          <img src="star.svg" alt="" />
          <p >{imdbRating}</p></span>
          <p>{Year.slice(0,4) || 'N/A'}</p>
          <span className='text-gray-400'>|</span>
          <p className='capitalize'>{Language.slice(0,2) || 'N/A'}</p>
           <span className='text-gray-400'>|</span>
           <p className="capatalize">{Type || 'N/A'}</p>
        </div>
      </div>
    </div>
    
  );
};

export default Moviecard;