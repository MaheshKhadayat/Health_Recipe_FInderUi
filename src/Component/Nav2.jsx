import React from 'react'
import { Link } from 'react-router-dom'

const Nav2 = () => {
  return (
    <nav className='text-lg mt-4 flex gap-14'>
    <Link to="/" className='underline decoration-2 underline-offset-4 decoration-orange-500 hover:scale-110 transition-transform duration-300' href='#'>Home</Link>
    <Link className='hover:scale-110  transition-transform duration-300' to="/aboutus">About</Link>
    <Link className='hover:scale-110  transition-transform duration-300' to="/recipe">Recipies</Link>
    </nav>
  )
}

export default Nav2