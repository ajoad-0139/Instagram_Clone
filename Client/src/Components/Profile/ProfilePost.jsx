import React, { useEffect } from 'react'
import {temp} from'../../Dummy/day'
import SinglePost from './SinglePost'
import { useSelector } from 'react-redux'
import { posts } from '../../Store/PostSlice'




const ProfilePost = () => {
  const currentPosts = useSelector(posts)

  useEffect(()=>{
    // console.log(currentPosts, 'current posts ')
  })
  
  return (
    <div className='w-[850px] h-auto flex justify-center flex-wrap mb-10 gap-1'>
        {
            
            currentPosts?currentPosts.map((item)=><SinglePost key={item._id} item={item}/>):null
        }
      
    </div>
  )
}

export default ProfilePost
