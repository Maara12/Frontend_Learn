import React from "react";

function MovieList()
{
    const movies = {
        m1: 'Inception',
        m2: 'Interstellar',
        m3: 'The Dark Knight',
        m4: 'Parasite',
        m5: 'Spirited Away',
    };

    return(
        <div>
            <ol>
                {Object.entries(movies).map(([id,movie])=>(
                    <li key={id}>{id}.{movie}</li>
                ))}
                {/* {movies.map((movie,index) =>(
                    <li key={index}>{movie}</li>
                ))} */}
            </ol>
        </div>
    )
}

export default MovieList