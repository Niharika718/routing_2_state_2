import React,{useState} from "react";

function InputHandler() {
    const [inputValue, setInputValue] = useState('')
    return (
        <div>
            <input type="text" placeholder="enter here" onChange={(e) => setInputValue(e.target.value)}/>
            <h1>{inputValue}</h1>
        </div>
    )
}
export default InputHandler