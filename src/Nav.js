import {NavLink} from "react-router-dom"
import { FaSearch } from "react-icons/fa";

function Nav() {


    return (
        <div className="nav">
        <FaSearch></FaSearch>
            <NavLink className="navlink" to="/login">Login</NavLink>
            <NavLink className="navlink" to="/home">Home</NavLink>
            <NavLink className="navlink" to="/likes">Likes</NavLink>
              {/* <NavLink className="navlink" to="/moviecontainer">MovieContainer</NavLink> */}
           <h1>TuneFlixTwo</h1>
         
        </div>
    )
}

export default Nav