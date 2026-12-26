function MovieContainerThree({musicVideos}) {


    return (
<div className="movie-container-three">
<h2>Because you watched ...</h2>
    {musicVideos[0]?.map((video) => 
<video src={video.previewUrl} key={video.trackId} width="40%" controls></video>
)}
</div>

    )
}

export default MovieContainerThree