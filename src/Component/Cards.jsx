import React from 'react'
import Card from './Card'
import Line from './Line'

const Cards = () => {
  return (
    <div className='mt-12'>
    <h1 className='text-center text-[#173a34] font-bold text-4xl'>What you'll get</h1>
    <div className='w-[85%] mt-4 ml-auto mr-auto  flex justify-between '>
        <Card img='https://thvnext.bing.com/th/id/OIP.k3lFigERj8G4SXOyELE-wQHaF7?o=7&cb=12rm=3&ucfimg=1&rs=1&pid=ImgDetMain&o=7&rm=3"
        alt="logo' title='Whole Wheat Recipe' desc='Each dish uses everyday, unprocessed ingredients.'       
        />
        <Card img='https://thvnext.bing.com/th/id/OIP.lHzi-nnQupqJ4QNtmtgWRgHaHa?w=201&h=200&c=7&r=0&o=7&cb=12&dpr=1.7&pid=1.7&rm=3&ucfimg=1"
        alt="logo' title='Minimum fuss' desc='All recipes are designed to make eating healthy quick and easy.'       
        />
        <Card img='https://thvnext.bing.com/th?q=Search+Logo+Clip+Art&w=120&h=120&c=1&rs=1&qlt=70&o=7&cb=1&dpr=1.7&pid=InlineBlock&rm=3&ucfimg=1&mkt=en-IN&cc=IN&setlang=en&adlt=moderate&t=1&mw=247"
        alt="logo' title='Search in seconds' desc='Filter by name or ingredient and jump straight to the recipe you need.'       
        />
    </div>
    <Line/>
    </div>
  )
}

export default Cards