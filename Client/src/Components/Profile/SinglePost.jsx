import React, { useState } from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faHeart, faComment } from '@fortawesome/free-solid-svg-icons'
import { useNavigate } from 'react-router-dom'
import { useDispatch } from 'react-redux'
import { setPostById } from '../../Store/PostSlice'
import { setUserBySingleId } from '../../Store/UserSlice'

const SinglePost = ({item}) => {
  const [flag, setFlag]=useState(false)
  const navigate = useNavigate();
  const dispatch = useDispatch();

  return (
    <section onClick={()=>{dispatch(setPostById(null)); dispatch(setUserBySingleId(null)) ; navigate(`/post/${item._id}`);}}  className='w-[270px] h-[270px] relative group'>
        <div  className=" cursor-pointer gap-5 text-white w-full h-full absolute hidden group-hover:flex bg-opacity-30 bg-black justify-center items-center">
          <div className="flex gap-1 justify-center items-center ">
            <FontAwesomeIcon size='lg' icon={faHeart}/>
            <p className='font-bold text-lg'>{item.likes.length}</p>
          </div>
          <div className="flex gap-1 justify-center items-center ">
            <FontAwesomeIcon size='lg' icon={faComment}/>
            <p className='font-bold text-lg'>{item.comments.length}</p>
          </div>
        </div>
        <img className='w-full h-full object-cover' src={item.file} alt="" />
    </section>
  )
}

export default SinglePost
