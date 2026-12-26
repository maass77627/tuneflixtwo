
import './App.css';
import Nav from "./Nav"
import Home from "./Home"
import { BrowserRouter, Routes, Route} from "react-router-dom"
import {useEffect, useState} from "react"
import MovieContainerOne from './MovieContainerOne';
import MovieContainerTwo from './MovieContainerTwo';
import MovieContainerThree from './MovieContainerThree';
import MovieContainerFour from './MovieContainerFour';
function App() {

  const [musicVideos, setMusicVideos] = useState([])


useEffect(() => {
  fetch("https://itunes.apple.com/search?term=pop&media=musicVideo&entity=musicVideo&limit=50")
    .then((res) => res.json())
    .then((json) => {
      setMusicVideos((prev) => [...prev, json.results])
      console.log(json.results)})
}, [])



  return (
    <div className="App">
      
     {/* <header>TuneFlixTwo</header> */}
     <BrowserRouter>
     <Nav></Nav>
     <MovieContainerOne musicVideos={musicVideos}></MovieContainerOne>
     <MovieContainerTwo musicVideos={musicVideos}></MovieContainerTwo>
     <MovieContainerThree musicVideos={musicVideos}></MovieContainerThree>
     <MovieContainerFour musicVideos={musicVideos}></MovieContainerFour>
     <Routes>
      <Route path="/" element={<Home></Home>}></Route>
       {/* <Route path="/home" element={<Nav></Nav>}></Route> */}
       {/* <Route path="/MovieContainer" element={<MovieContainer musicVideos={musicVideos}></MovieContainer>}></Route> */}
     </Routes>
     </BrowserRouter>

    </div>
  );
}

export default App;
