import React from 'react'
import Nav from './Component/Nav'
import { Route, Routes } from 'react-router-dom'
import Home from './Pages/Home'
import Contact from './Pages/Contact'
import Blog from './Pages/Blog'
import About_Us from './Pages/About_Us'
import NotFound from './Pages/NotFound'
import Team from './Pages/Team'
import Work from './Pages/Work'
import BlogDetails from './Pages/BlogDetails'

const App = () => {
  return (
    <>
    <Nav/>
    <Routes>
      <Route path='/' element={<Home/>} />
      <Route path='/contactus' element={<Contact/>} />
      <Route path='/blog' element={<Blog/>} />
      <Route path='/blog/:id' element={<BlogDetails/>} />
      <Route path='/aboutus' element={<About_Us/>}>
      <Route path='team' element={<Team/>}/>
      <Route path='work' element={<Work/>}/>
      </Route>
      <Route path='*' element={<NotFound/>}/>
    </Routes>
    </>

  )
}

export default App