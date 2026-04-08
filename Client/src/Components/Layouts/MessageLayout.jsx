import React, { useEffect } from 'react'
import { Outlet } from 'react-router-dom'
import Chats from '../Messages/Chats'
import { useState } from 'react'
import FindPerson from '../Modals/FindPerson'
import { useSelector } from 'react-redux'
import { isShowFindPersonModal } from '../../Store/UtilsSlice'



const MessageLayout = () => {
    const [outletWidth, setOutletWidth]=useState(null)
    const currentIsShowFindPersonModal = useSelector(isShowFindPersonModal)
    useEffect(()=>{
        setOutletWidth(`${window.innerWidth-500}px`)
    })
  return (
    <div className='w-full h-screen flex'>
      {
        currentIsShowFindPersonModal?
          <FindPerson/>
        :null
      }
      <div className="h-full w-[500px]">
        <Chats/>
      </div>
      <div style={{width:outletWidth}} className="h-full">
        <Outlet/>
      </div>
    </div>
  )
}

export default MessageLayout
