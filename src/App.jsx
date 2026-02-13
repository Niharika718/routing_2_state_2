import React, { useState } from "react";

import Counter from "./Counter";
import BgChanger from "./BgChanger";
import InputHandler from "./InputHandler";
import { Routes, Route } from "react-router-dom";

import Navbar from "./Navbar";
function App(){
  return(
  <div>
    <Navbar/>
    <h1>MainComp</h1>
     {/* <Counter/>
        <hr/>
        <BgChanger/>
        <hr/> */}
        {/* <InputHandler/> */}
        <Routes>
          <Route path='/counter' element={<Counter/>}/>
          <Route path='/bgChanger' element={<BgChanger/>}/>
          <Route path='/inputHandler' element={<InputHandler/>}/>
            </Routes>
            </div>
  )
}
export default App

