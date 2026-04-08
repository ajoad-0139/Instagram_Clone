import React, { useEffect, useState } from 'react'
import { useSelector } from 'react-redux'
import { isNotificationNav } from '../../Store/UtilsSlice'
import axios from 'axios'
import { token } from '../../Store/UserSlice'

const SingleNotification = ({notificationContent, likeID, commentID, followerID}) => {
    const currentIsNotificationNav = useSelector(isNotificationNav)
    const [person, setPerson] = useState(null);
    const currentToken = useSelector(token) 
    useEffect(()=>{
        if(person) console.log(notificationContent, person);
        console.log(commentID, 'commentid', currentIsNotificationNav)
    })
    useEffect(()=>{
        const fetchUser =async(_id)=>{
            try {
                const response = await axios.get(
                    'http://localhost:3000/api/v1/user/getSingleUserBySingleId',
                    {
                    params: { _id },
                    headers: { Authorization: `Bearer ${currentToken}` },
                    }
                );
                setPerson(response.data.User)
                } catch (error) {}
        }
        if(likeID) fetchUser(likeID)
        else if (followerID) fetchUser(followerID)
    },[])

    
  if(commentID && likeID && currentIsNotificationNav && person) return <>
    <div className='w-full h-[65px] hover:bg-neutral-900 flex justify-start items-center px-[25px] '>
        <div className="w-[40px] h-[40px] rounded-full bg-white">
                <img src={person.image} alt=""  className='w-full h-full rounded-full object-cover'/>
        </div>
        <div className='w-[85%]  ml-[20px] h-full flex justify-between items-center'>
            <p className='w-[50%]  h-[80%] flex justify-start items-center text-white text-sm'>{person.name} {notificationContent.likes.length>1?`and ${notificationContent.likes.length-1}`:null} liked your post</p>
            <div className="w-[45px] h-[45px] rounded-lg">
                <img className='w-full h-full rounded-lg object-cover ' src={notificationContent.file} alt="" />
            </div>
        </div>
    </div>
    <div className='w-full h-[65px] hover:bg-neutral-900 flex justify-start items-center px-[25px] '>
        <div className="w-[40px] h-[40px] rounded-full bg-white">
                <img src={commentID.userProfile.image} className='w-full h-full rounded-full object-cover'/>
        </div>
        <div className='w-[85%]  ml-[20px] h-full flex justify-between items-center'>
                <p className='w-[50%]  h-[80%] flex justify-start items-center text-white text-sm'>{commentID.userProfile.name} commented on your post {commentID.content}</p>
                <div className="w-[45px] h-[45px] rounded-lg">
                    <img className='w-full h-full rounded-lg object-cover ' src={notificationContent.file} alt="" />
                </div>
        </div>
    </div>
  </>
  if(commentID && currentIsNotificationNav) return <>
    <div className='w-full h-[65px] hover:bg-neutral-900 flex justify-start items-center px-[25px] '>
        <div className="w-[40px] h-[40px] rounded-full bg-white">
                <img src={commentID.userProfile.image} className='w-full h-full rounded-full object-cover'/>
        </div>
        <div className='w-[85%]  ml-[20px] h-full flex justify-between items-center'>
                <p className='w-[50%]  h-[80%] flex justify-start items-center text-white text-sm'>{commentID.userProfile.name} commented on your post : {commentID.content}</p>
                <div className="w-[45px] h-[45px] rounded-lg">
                    <img className='w-full h-full rounded-lg object-cover ' src={notificationContent.file} alt="" />
                </div>
        </div>
    </div>
  </>
    if(!person) return <p>Loading...</p>
  return (
    <div className="w-full h-[65px]">
        {
            currentIsNotificationNav?
                <div className='w-full h-[65px] hover:bg-neutral-900 flex justify-start items-center px-[25px] '>
                    
                            <div className="w-[40px] h-[40px] rounded-full bg-white">
                                    <img src={person.image} alt=""  className='w-full h-full rounded-full object-cover'/>
                            </div>
                    
                    {followerID ?
                        <div className='w-[85%]  ml-[20px] h-full flex justify-between items-center'>
                            <p className='w-[50%]  h-[80%] flex justify-start items-center text-white text-sm'>{person.name} started following you</p>
                            <button className='px-5 py-1 rounded-lg bg-blue-500 hover:bg-blue-600 text-white'>Follow</button>
                        </div>
                    :null }
                    {likeID ?
                        <div className='w-[85%]  ml-[20px] h-full flex justify-between items-center'>
                            <p className='w-[50%]  h-[80%] flex justify-start items-center text-white text-sm'>{person.name} {notificationContent.likes.length>1?`and ${notificationContent.likes.length-1}`:null} liked your post</p>
                            <div className="w-[45px] h-[45px] rounded-lg">
                                <img className='w-full h-full rounded-lg object-cover ' src={notificationContent.file} alt="" />
                            </div>
                       </div>
                    :null }
                </div>
            :null
        }
    </div>
  )
}

export default SingleNotification
