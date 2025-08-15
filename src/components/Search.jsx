const Search = ({ searchTerm, setSearchTerm }) => {
  return (
    <div className='search'> 
      <div className='text-3xl outline-none'>
        <img src="https://moodflix-sandy.vercel.app/search.svg" alt="search" />
        <input 
          type="text" 
          placeholder='Search any movie name'
          value={searchTerm} 
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>
    </div>
  );
};
export default Search