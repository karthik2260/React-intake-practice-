import { useState } from "react"

function Counter(){

const [UserName,setUserName] = useState("")
const [password,setPassword] = useState("")

function handleSubmit(){
    alert(`UserName: ${UserName}\nPassword:${password}`)
}
    return (
<div>

<h2>Login Form</h2>

<input type="text"
placeholder="UserName"
value={UserName}
onChange={(e) => setUserName(e.target.value)}

/>

<br />

<input type="password"
placeholder="password"
value={password}
onChange={(e) => setPassword(e.target.value)}
 />

 <br />

 <button onClick={handleSubmit}>Login</button>

</div>
    )
}

export default Counter