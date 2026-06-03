import { useState } from "react";
import Child from "./Child";


function Parent(){
    const [name,setName] = useState("Karthik")


    return(

        <>
        
        <button onClick={() => setName("Ziya")}>Change Name</button>
        <Child name={name}/>
        </>
    )
}

export default Parent