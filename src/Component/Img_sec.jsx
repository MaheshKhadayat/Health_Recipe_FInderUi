import React from 'react'
import Kitchen from '../assets/Kitchen.jpeg'

const Img_sec = () => {
  return (
   <section className="m-auto mt-12 border border-gray-300 rounded-2xl w-[85%] max-w-6xl flex items-center justify-center overflow-hidden shadow-md">
  <img
    src={Kitchen}
    alt="Kitchen"
    className="w-full h-auto object-cover"
  />
</section>


  )
}

export default Img_sec
