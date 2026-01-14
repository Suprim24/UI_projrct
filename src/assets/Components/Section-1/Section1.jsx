import React from 'react'
import Navbar from './Navbar'
import Leftpart from './Leftpart'
import Rightpart from './Rightpart'

const Section1 = (props) => {
  
  return (
    <div className='h-screen bg-stone-300 p-7 gap-1.5'>
      
      <Navbar/>
      <div className='flex flex-wrap gap-3' >
        <Leftpart/>
        <Rightpart reviews={props.reviews} />
      </div>
      
      </div>
  )
}

export default Section1