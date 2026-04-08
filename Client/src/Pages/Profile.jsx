import React from 'react'
import ProfileLayout from '../Components/Layouts/ProfileLayout'
import { useEffect } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { token } from '../Store/UserSlice'
import { downloadAllPosts, downloadPost, posts } from '../Store/PostSlice'
import { useParams } from 'react-router-dom'
import { downloadAllFollower, downloadAllFollowing, setIsNotificationNav, setIsSearchNav, setNavWidth } from '../Store/UtilsSlice'



const Profile = () => {
  const dispatch = useDispatch()
  const currentPosts = useSelector(posts)
  const currentToken = useSelector(token)

  const {id} = useParams();


  useEffect(()=>{
    // console.log(id, 'inside profile useEffect');
     dispatch(downloadPost({currentToken, id}))
     dispatch(downloadAllFollower({currentToken,id}))
     dispatch(downloadAllFollowing({currentToken,id}))
    // console.log(id)
    // console.log(currentPosts)
  },[id])
  useEffect(()=>{
    dispatch(setNavWidth('355px'))
    dispatch(setIsSearchNav(false));
    dispatch(setIsNotificationNav(false))
  },[])
  return (
    <div className='text-white  min-h-screen ml-2 px-[15%] pt-6'>
      <ProfileLayout/>
    </div>
  )
}

export default Profile
