import React from 'react'

function Search(props) {
  return (
   <div className="search">
    <div>
        <img src="Vector.svg" alt="search" />

        <input type="text" placeholder='search through thousends of movies' value={props.searchTerm} onChange={(event) => props.setSearchTerm(event.target.value)}/>
    </div>
   </div>
  )
}

export default Search