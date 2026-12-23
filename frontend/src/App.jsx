import { useState } from 'react'
import { Routes,Route } from 'react-router'
import Home from './components/common/Home'
import News from './pages/News'
import Navbar from './components/common/Navbar'
import NewsDetails from './pages/NewsDetails'


function App() {
  return (
    <>
    <Navbar/>
   <Routes>  
      <Route path='/' element={<Home/>}></Route>
      <Route path='/news' element={<News/>}></Route>
      <Route path='/news/:id' element={<NewsDetails/>}></Route>
   </Routes>
    </>
   
  )
}

export default App
  