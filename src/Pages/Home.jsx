import React from 'react'
import { useNavigate } from 'react-router-dom'

const Home = () => {
    const Navigate = useNavigate()
  return (
    <div>
        <h1>HOME</h1>
        <button onClick={()=>{Navigate('/contactus')}}>Go to Next Page</button>
    </div>
  )
}

export default Home