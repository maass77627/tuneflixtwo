import MovieContainerOne from "./MovieContainerOne"
import MovieContainerTwo from "./MovieContainerTwo"
import MovieContainerThree from "./MovieContainerThree"
import MovieContainerFour from "./MovieContainerFour"
import Genres from "./Genres"
import GenreContainerTwo from "./GenreContainerTwo"
function Home({musicVideos, genres, genreFilter}) {


    return (
<div className="home">
<h1>This is the Home</h1>
<Genres genres={genres} ></Genres>
<GenreContainerTwo genreFilter={genreFilter}  musicVideos={musicVideos}></GenreContainerTwo>
<MovieContainerOne musicVideos={musicVideos}></MovieContainerOne>
     <MovieContainerTwo musicVideos={musicVideos}></MovieContainerTwo>
     <MovieContainerThree musicVideos={musicVideos}></MovieContainerThree>
     <MovieContainerFour musicVideos={musicVideos}></MovieContainerFour>
</div>

    )
}

export default Home