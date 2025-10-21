import React from 'react'
import Nav2 from './Nav2'
const Nav = () => {
  return (
    <header className='px-5 flex justify-between'>
    <div className='flex'>
        <img className='h-18 w-15' src="https://tse3.mm.bing.net/th/id/OIP.Q6rN6tQzYW69TNve3ZCQ0QHaF7?cb=12&pid=ImgDet&ucfimg=1&w=192&h=153&c=7&dpr=1.7&o=7&rm=3" alt="logo" />
        <h2 className='text-lg text-[#173a34] mt-4'>Healthy Recipe Finder</h2>
    </div>
    <div>
      <Nav2 />
    </div>
    <button className='px-2 mt-4 text-base  text-white border py-2 bg-[#173a34]'>Browse Recipes</button>
    </header>
  )
}

export default Nav