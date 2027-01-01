import {FaHeart} from "react-icons/fa"

function GenreContainerTwo(musicVideos, genreFilter) {
    console.log(musicVideos)
  let filteredVideos = musicVideos[0]?.filter((video) => video.primaryGenre === genreFilter)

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
        <div className="genre-container-two">
          {musicVideos[0]?.map((video) => 
              <div>
          <video src={video.previewUrl} key={video.trackId} width="40%" controls></video>
          <FaHeart onClick={handleLike}></FaHeart>
          </div>
          
          )}

        </div>
    )
}

export default GenreContainerTwo