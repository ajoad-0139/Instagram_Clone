import React, { useEffect } from 'react'
import { useDispatch } from 'react-redux'
import { setIsNotificationNav, setIsSearchNav, setNavWidth } from '../Store/UtilsSlice'
import MessageLayout from '../Components/Layouts/MessageLayout'

const Messages = () => {
  const dispatch = useDispatch()
  useEffect(()=>{
    dispatch(setNavWidth('70px'))
    dispatch(setIsSearchNav(false));
    dispatch(setIsNotificationNav(false))
  },[])
  return (
    <div className='text-white w-full h-screen flex justify-center items-center'>
      <MessageLayout/>
    </div>
  )
}

export default Messages
