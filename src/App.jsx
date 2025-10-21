import React from 'react'
import Nav from './Component/Nav'
import Heading from './Component/Heading'
import Img_sec from './Component/Img_sec'
import Cards from './Component/Cards'
import Card from './Component/Card'
import Line from './Component/Line'
import Img_Sec2 from './Component/Img_Sec2'
import Last_Sec from './Component/Last_Sec'
import Footer from './Component/Footer'

const App = () => {
  return (
    <main className=''>
      <Nav/>
      <Line/>
      <Heading/>
      <Img_sec/>
      <Cards/>
      <Img_Sec2/>
      <Last_Sec/>
      <Footer/>
      
    </main>
  )
}

export default App