import React, { useState } from "react";

function Counter(){
      const [count,setCount]=useState(0)
      const [c,setC]=useState('hani')
  return(
    <div>
    <h1>10k coders</h1>
    <h2>hyd kphb</h2>
    <h3>500072</h3>
    <button onClick={()=>{setCount(count+1)}}>+</button>
    <p>{count}</p>
    <button onClick={()=>{setCount(count-1)}}>-</button>
        <hr/>
    </div>
  )
}
export default Counter