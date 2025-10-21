import React from 'react'
import { Link, Outlet } from 'react-router-dom'
const About_Us = () => {
  return (
    <div>
        <h1>About Us Page</h1>
        <nav>
            <Link to='team'>Team</Link>
            <Link to='work'>Work</Link>
        </nav>
        <Outlet/>
    </div>
  )
}

export default About_Us