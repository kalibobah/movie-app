import React from 'react'

function Card( {movie : {title, vote_average, release_date, poster_path, original_language}} ) {
  return (
    <div className='movie-card'>
        <img src={ poster_path ? `https://image.tmdb.org/t/p/w500${poster_path}` : 'https://via.placeholder.com/500x750?text=No+Image' } alt={title} />
    
    <div className="mt-4">
        <h3>
            {title}
        </h3>

        <div className="content">
            <div className="rating">
                <img src="star.png" alt="star" />
                <p>
                    {vote_average ? vote_average.toFixed(1) : 'N/A'}
                </p>
                <span>
                    •
                </span>
                <p className='lang'>{original_language}</p>
                <span>
                    •
                </span>
                <div className="year">{release_date ? release_date.split("-")[0] : "N/A"}</div>
            </div>
        </div>
    </div>

    </div>

  )
}

export default Card