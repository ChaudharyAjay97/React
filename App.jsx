import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Home from './Home'
import About from './About'
import Contact from './Contact'
import Navbar from './Navbar'

function App() {
 

  return (
    <>
      <h1 style={{textAlign:"center"}}>Roter Task 2</h1>
      <BrowserRouter>
      <Navbar/>
      <Routes>
        <Route path='/home' element={<Home></Home>}></Route>
        <Route path='/about' element={<About/>}></Route>
        <Route path='/contact' element={<Contact/>}></Route>

      </Routes>
      </BrowserRouter>
        
    </>
  )
}

export default App
