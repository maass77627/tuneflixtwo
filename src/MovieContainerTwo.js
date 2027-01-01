

function MovieContainerTwo({musicVideos}) {


    return (
        <>
        <div className="heading-wrap">
<h2>Continue Watching</h2>
</div>
        
<div className="movie-container-two">

{musicVideos[0]?.map((video) => 
<video src={video.previewUrl} key={video.trackId} width="40%" controls></video>
)}
</div>
</>
    )
}

export default MovieContainerTwo