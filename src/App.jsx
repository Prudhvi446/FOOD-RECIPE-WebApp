import React from 'react'
import { Routes, Route } from 'react-router-dom'
import NavBar from './components/navbar'
import Favourits from './pages/favourits'
import Details from './pages/details'
import Home from './pages/home'

const App = () => {
  return (
    <div>
      <div className="min-h-screen p-6 bg-white text-gray-600 text-lg">
        <NavBar />
        <Routes>
          <Route
            path='/'
            element={<Home />}
          />
          <Route
            path='/favorites'
            element={<Favourits />}
          />
          <Route
            path='/recipe-item/:id'
            element={<Details />}
          />
        </Routes>
      </div>
    </div>
  )
}

export default App