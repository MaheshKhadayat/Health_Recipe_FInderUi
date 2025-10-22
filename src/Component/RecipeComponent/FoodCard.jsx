import React from 'react'


const FoodCard = ({img,title,Desc,NPeople,preptime,time}) => {
  return (
    <div className='h-115 w-80 box-border border border-gray-200 rounded-xl py-1 px-2 '>
    <img className='h-60 w-full rounded-lg object-cover' src={img} alt="" />
    <h1 className="text-lg mt-2 font-medium text-[#173a34]">{title}</h1>
    <p className='mt-2 text-gray-500 leading-5 text-sm'>{Desc}</p>
    <p className='mt-3 text-sm text-[#173a34]'>👤 Servings: {NPeople} <span className='ml-6'>⏰ Prep : {preptime}{preptime==0?'min':'mins'} </span></p>
    <p className='mt-2 text-sm text-[#173a34]'>🔔 Timing: {time} {time==0?'min':'mins'} </p>
    <button className='text-center mt-4 py-2 px-2 rounded-full bg-[#173a34] w-full border border-[#173a34] text-white '>View Recipe</button>
    </div>
  )

}

export default FoodCard