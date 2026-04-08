import React from 'react'
import { Link } from 'react-router-dom'

const SingleHomeSuggestedComponent = ({user, flag}) => {
  // console.log(user)
  const handleClick = ()=>{
    
  }
  return (
    <section  className='w-full h-[50px] bg-black text-white flex justify-between items-center'>
        <div className="w-[60%] h-full flex justify-start items-center gap-3">
          <Link to={`/profile/${flag?user.id:user._id}`} className=" cursor-pointer h-full w-[50px] rounded-full bg-white">
            <div  className=" cursor-pointer h-full w-[50px] rounded-full bg-white">
              <img className='rounded-full h-full w-full object-cover' src={user.image_url?user.image_url:user.image} alt="" />
            </div>
          </Link>
          <div className="flex flex-col justify-center items-center">
              <p className='font-bold text-[14px]'>{user?.name}</p>
              <p className='text-[13px]'>{user?.name}</p>
          </div>
        </div>
        <Link className='text-blue-600 hover:text-white text-[14px]'>{flag?'Switch':'Follow'}</Link>
      </section>
  )
}

export default SingleHomeSuggestedComponent
