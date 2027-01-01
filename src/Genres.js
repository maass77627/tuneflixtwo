

function Genres({genres, genreFilter, setgenreFilter}) {
console.log(genres)
    let updatedGenres = [...new Set(genres)]


    function filterGenre(genre) {
        console.log("clicked")
        setgenreFilter(genre)
    }

    return(
        <>
         <h2>This is the genre container</h2>
        <div  className="genres">
           
            {updatedGenres.map((genre) => <div onClick={(genre) => filterGenre(genre)} className="genre"><h2>{genre}</h2></div> )}
          
        </div>
        </>
    )
}

export default Genres