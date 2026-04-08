import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'

const SingleDayComponent = ({translate, name , item}) => {
  let userName =item.createdBy[0].name
  if(typeof(userName)==='string'){
    if(userName.length>10) userName=userName.slice(0,9)
  }

  useEffect(()=>{
    console.log(item)
    console.log(userName)
  })

  return (
    <Link to={`/stories/${item._id}`} >
      <div className="w-[80px] h-full flex flex-col items-center justify-center duration-500" style={{transform:`translateX(-${translate}px)`}}>
        <div className=' w-[64px] h-[64px]  rounded-full bg-gradient-to-r from-amber-500 to-pink-500 flex justify-center items-center'>
            <div className='w-[60px] h-[60px]  rounded-full  bg-black'>
                <img className='w-full h-full object-cover rounded-full' src={item.createdBy[0].image} alt="" />
            </div>
        </div>
        
        <p className='text-white font-semibold text-[12px]'>{userName}</p>
    </div>
    </Link>
  )
}

export default SingleDayComponent
