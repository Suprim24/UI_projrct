import React from 'react'
import Card from './Card'

const Rightpart = (props) => {
    console.log(props.reviews)
  return (
    <div id="right" className='mt-10 p-2 w-270 flex gap-10  overflow-x-auto'>
      {props.reviews.map((e)=>{
        return <Card rank={e.rank} paragraph={e.paragraph} image={e.image} status={e.status} />
      })}
    </div>
  )
}

export default Rightpart