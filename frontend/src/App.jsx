import { useState } from 'react'
import { Routes,Route } from 'react-router'
import Home from './pages/Home'
import News from './pages/News'
import Navbar from './components/common/Navbar'


function App() {
  return (
   <Routes>
      <Route path='/' element={<Navbar/>}></Route>
      <Route path='/news' element={<News/>}></Route>
   </Routes>
  )
}

export default App
  