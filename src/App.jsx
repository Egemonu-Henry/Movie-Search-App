import React from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import Favourite from './pages/Favourite'
import MovieDetails from './pages/MovieDetails'

const App = () => {
  return (
    <div>
      {/* <h1>Movie Search...</h1> */}
      
      
      
      <BrowserRouter>
        <Routes>
          <Route path="/" element={< Home/>} />
          <Route path="/movie/:id" element={< MovieDetails/>} />
          <Route path="/favourite" element={< Favourite/>} />
        </Routes>
      </BrowserRouter>
    </div>
  )
}

export default App

