import React from 'react'
import SinglePostComponent from './SinglePostComponent'
import { useSelector } from 'react-redux'
import { timelinePosts } from '../../Store/PostSlice'

const HomePosts = () => {

  const currentTimelinePosts = useSelector(timelinePosts)



  return (
    <div className='w-full h-auto flex flex-col gap-5 justify-start items-center '>
      {
        currentTimelinePosts.map((item)=><SinglePostComponent key={item._id} item={item}/>)
      }
    </div>
  )
}

export default HomePosts
