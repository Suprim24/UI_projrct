import React from 'react'

const Card = (props) => {
  return (
   <div className='h-full overflow-hidden relative w-80 rounded-4xl shrink-0'>
     <img className='h-full w-full object-cover opacity-78' src={props.image} alt="" />
   <div className=' absolute top-0 left-0 h-full w-full flex justify-between flex-col '>
   <div className='flex justify-between flex-col '><h1 className='text-3xl rounded-full w-10 flex justify-center h-10 m-5 p-1  bg-white w-10 h-10 '>{props.rank}</h1></div>
   <div><p className='text-lg text-w opacity-115 p-2 tracking-widest text-white hover:text-cyan-300 hover:text-xl '>{props.paragraph}</p></div>
    <button className='text-amber-50 m-10 bg-cyan-500 h-10 rounded-4xl text-3xl flex justify-center hover:bg-cyan-800 uppercase'><h1 >{props.status}</h1></button>
    </div>
   </div>
  )
}

export default Card