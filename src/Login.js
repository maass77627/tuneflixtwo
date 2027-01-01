
import {useState} from "react";

function Login({setCurrentUser, currentUser}) {

    const [formData, setFormData] = useState({
            username: "", 
            password: ""

    })

    function handleChange(e) {
console.log(e.target.value)
       setFormData((prev) => ({...prev, [e.target.name]: e.target.value}))
    }

function handleSubmit(e) {
    e.preventDefault()

fetch("http://localhost:3004/users", {
    method: "POST",
    headers: {
        "Content-Type": "application/json"

    },
    body: JSON.stringify(formData)
})
.then((res) => res.json())
.then((json) => console.log(json))

setCurrentUser({...formData})
console.log(currentUser)
}

    return (
<div className="loginform"> 
    <login form></login>
    <h2>Login</h2>
<form className="form" onSubmit={handleSubmit}>
    <label>Username:</label>
    <input onChange={(e) => handleChange(e)} type="text" name="username" value={formData.username}></input>
    <label>Password:</label>
    <input onChange={(e) => handleChange(e)} type="text" name="password" value={formData.password}></input>
    <input type="submit" value="submit"></input>
    {/* <input type="text" name=""></input> */}
</form>

</div>

    )
}

export default Login