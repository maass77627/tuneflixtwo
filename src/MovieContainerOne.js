import { FaHeart } from "react-icons/fa";


function MovieContainerOne({musicVideos}) {
console.log(musicVideos)
console.log(musicVideos[0]?.previewUrl);


function handleLike() {
fetch("localhost:3004/users", {
    method: "POST",
    headers: {
        "Content-Type": "application/json"
    },
    body: JSON.stringify()
})
.then((res) => res.json())
.then((json) => console.log(json))
    console.log("clicked")
}

    return (
        <>
        <div className="heading-wrap">
<h2>We Think You'll Love These</h2>
</div>
 <div className="movie-container-one">
    
{musicVideos[0]?.map((video) => 
    <div>
<video src={video.previewUrl} key={video.trackId} width="40%" controls></video>
<FaHeart onClick={handleLike}></FaHeart>
</div>

)}

 </div>
 <div>
    
 </div>
</>
    )
}

export default MovieContainerOne