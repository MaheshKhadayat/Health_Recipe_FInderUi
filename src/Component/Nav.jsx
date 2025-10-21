import React from 'react'
import { Link } from 'react-router-dom'

const Nav = () => {
  return (
    <nav>
    <Link to="/">Home</Link>
    <Link to="/contactus">Contact_Us</Link>
    <Link to="/aboutus">About_Us</Link>
    <Link to="/blog">Blogs</Link>
    </nav>
  )
}

export default Nav