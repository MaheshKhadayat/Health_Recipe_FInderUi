import React from 'react'
import HeadingSec from './HeadingSec'
import SearchBar from './SearchBar'
import FoodCards from './FoodCards'

const Recipe = () => {
  return (
    <section className='w-[85%] m-auto'>
        <HeadingSec/>
        <SearchBar/>
        <FoodCards/> 
    </section>

  )
}

export default Recipe