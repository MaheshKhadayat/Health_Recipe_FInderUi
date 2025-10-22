import React from 'react'
import Nav from './Component/Nav'
import Footer from './Component/Footer'
import HeadingSec from './Component/RecipeComponent/HeadingSec'
import Recipe from './Component/RecipeComponent/Recipe'
import { Route, Routes } from 'react-router-dom'
import Home from './Home'

const App = () => {
  return (
    <main className=''>
      <Nav/>
      <Routes>
      <Route path='/' element={<Home/>}/>
      <Route path='/recipe' element={<Recipe/>}/>
      </Routes>
      <Footer/>
      
    </main>
  )
}

export default App