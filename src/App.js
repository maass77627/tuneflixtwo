
import './App.css';
import Nav from "./Nav"
import Home from "./Home"
import Login from "./Login"
import { BrowserRouter, Routes, Route} from "react-router-dom"
import {useEffect, useState} from "react"
import MovieContainerOne from './MovieContainerOne';
import MovieContainerTwo from './MovieContainerTwo';
import MovieContainerThree from './MovieContainerThree';
import MovieContainerFour from './MovieContainerFour';
function App() {
const [currentUser, setCurrentUser] = useState({})
  const [musicVideos, setMusicVideos] = useState([])
const [genres, setGenres] = useState([])
const [genreFilter, setGenreFilter] = useState("")

useEffect(() => {
  fetch("https://itunes.apple.com/search?term=pop&media=musicVideo&entity=musicVideo&limit=50")
    .then((res) => res.json())
    .then((json) => {
      setMusicVideos((prev) => [...prev, json.results])
      setGenres(json.results.map((video) => video.primaryGenreName))
      console.log(json.results)})
}, [])






  return (
    <div className="App">
      
    
     <BrowserRouter>
     <Nav></Nav>
    
     <Routes>
      <Route path="/home" element={<Home genreFilter={genreFilter} setGenreFilter={setGenreFilter} genres={genres} musicVideos={musicVideos}></Home>}></Route>
      <Route path="/login" element={<Login currentUser={currentUser} setCurrentUser={setCurrentUser}></Login>}></Route>
       
     </Routes>
     </BrowserRouter>

    </div>
  );
}

export default App;
