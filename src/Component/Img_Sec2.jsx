import React from 'react'
import Healthy from '../assets/Healthy.jpg'
const Img_Sec2 = () => {
  return (
    <section className='mt-13 flex w-[80%] m-auto justify-between gap-12'>
        <div className='flex flex-col m-auto'>
            <h1 className="text-4xl font-bold  text-[#173a34]" >Build for real life</h1>
            <p className='text-gray-500 mt-4'>Cooking shouldn't be complicated.These recipes come in under 30minutes of activity time,fit bussy, schedules, and taste good enough to repeat.</p>
            <p className='text-gray-500 mt-4'>Wheather you're new to kitchen or just need fresh ideas, we've got you covered.</p>
        </div>
        <div className='border border-gray-300 rounded-2xl w-full overflow-hidden shadow-md'>  
        <img src={Healthy} alt="" /> 
        </div>
    </section>

  )
}

export default Img_Sec2