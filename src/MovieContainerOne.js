


function MovieContainerOne({musicVideos}) {
console.log(musicVideos)
console.log(musicVideos[0]?.previewUrl);


    return (
        <>
        <div className="heading-wrap">
<h2>We Think You'll Love These</h2>
</div>
 <div className="movie-container-one">
    
{musicVideos[0]?.map((video) => 
<video src={video.previewUrl} key={video.trackId} width="40%" controls></video>
)}

 </div>
</>
    )
}

export default MovieContainerOne