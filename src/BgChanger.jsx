import React,{useState} from 'react'

function BgChanger(){
    const [bgColor,setBgColor]=useState({'clr':'black','padding':'30px'})
    function changeclr(p){
        setBgColor({...bgColor,clr:p})
    }
 return(
    <div style={{backgroundColor:bgColor.clr,padding:bgColor.padding}}>

    <button onClick={()=>changeclr('red')}>red</button>
    <button onClick={()=>changeclr('green')}>green</button>
    <button onClick={()=>changeclr('yellow')}>yellow</button>
    <button onClick={()=>changeclr('orange')}>orange</button>
    </div>
 )
}
export default BgChanger