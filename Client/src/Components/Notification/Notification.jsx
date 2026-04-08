import React, { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { downloadNotifications, isNotificationNav, notifications } from '../../Store/UtilsSlice'
import SingleNotification from './SingleNotification'
import { token } from '../../Store/UserSlice'

const Notification = () => {
    const currentIsNotificationNav = useSelector(isNotificationNav)
    const [flag, setFlag] = useState(true);
    const currentToken = useSelector(token)
    const currentNotifications = useSelector(notifications)

    const dispatch = useDispatch();

    useEffect(()=>{
      if(currentIsNotificationNav && flag) {
        dispatch(downloadNotifications({currentToken}))
        setFlag(false)
      }
      console.log(currentNotifications)
    })
  return (
    <div style={currentIsNotificationNav?{width:'430px'}:{width:'0px', height:'0px'}} className='border-r-[1px] border-neutral-600 flex flex-col justify-start items-center bg-black
     transition-width fixed z-10 w-[0px] top-0 bottom-0 left-[68px] '>
        {currentIsNotificationNav?<div className="w-full pl-[20px] flex justify-start items-center h-[80px]">
                                        <p className='text-white text-3xl font-bold font-sans'>Notifications</p>
                                   </div>:null}
        {currentNotifications.map((item)=>{
          if(item.likes && item.likes.length && item.comments && item.comments.length) return <SingleNotification likeID={item.likes[0]} commentID={item.comments[0]} notificationContent={item}/>
          else if(item.likes && item.likes.length)return <SingleNotification likeID={item.likes[item.likes.length-1]} notificationContent={item}/>
          else if(item.comments && item.comments.length)return <SingleNotification commentID={item.comments[0]} notificationContent={item}/>
          else if(item.likes && !item.likes.length && item.comments && !item.comments.length) return 
          return <SingleNotification followerID={item.followingID} notificationContent={item}/>
        })}
    </div>
  )
}

export default Notification
