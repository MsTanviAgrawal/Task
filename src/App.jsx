// import { useState } from 'react'
import './App.css'
import { Route, Routes } from 'react-router-dom'
import Home from './Components/Home.jsx'
import Story from './Components/Story.jsx'

function App() {
  return (
    <>
      <Routes>
        <Route path='/' element={<Home/>} />
        <Route path='/story/:id' element={<Story/>} />
      </Routes>
    </>
  )
}

export default App
