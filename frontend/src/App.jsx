import { useState } from 'react'
import { Routes,Route } from 'react-router'
import Home from './components/common/Home'
import News from './pages/News'
import Navbar from './components/common/Navbar'


function App() {
  return (
    <>
    <Navbar/>
   <Routes>  
      <Route path='/' element={<Home/>}></Route>
      <Route path='/news' element={<News/>}></Route>
   </Routes>
    </>
   
  )
}

export default App
  