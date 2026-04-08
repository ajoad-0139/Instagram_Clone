import React, { useEffect, useState } from 'react'
import {useDispatch, useSelector} from 'react-redux'
import {isShowAboutPostModal, setIsShowAboutPostModal} from '../../Store/UtilsSlice'
import { deletePost, posts } from '../../Store/PostSlice'
import {token} from '../../Store/UserSlice'

const SinglePostAbout = () => {
  const dispatch  = useDispatch()

  const currentToken = useSelector(token)
  const _id = useSelector(isShowAboutPostModal)
  return (
    <div className='z-[200] fixed top-0 left-0 right-0 bottom-0 backdrop-blur-sm flex justify-center items-center'>
      <div className="w-[400px] h-[450px] rounded-lg bg-zinc-800 flex flex-col justify-start">
        <button onClick={()=>dispatch(deletePost({currentToken, _id}))} className="w-full h-[50px] z-20 border-b-[1px] border-neutral-600 text-red-600 text-sm font-bold">Delete</button>
        <button className="w-full h-[50px] border-b-[1px] border-neutral-600 text-white text-sm ">Edit</button>
        <button className="w-full h-[50px] border-b-[1px] border-neutral-600 text-white text-sm ">Hide like count to others</button>
        <button className="w-full h-[50px] border-b-[1px] border-neutral-600 text-white text-sm ">Turn off commenting</button>
        <button className="w-full h-[50px] border-b-[1px] border-neutral-600 text-white text-sm ">Share to...</button>
        <button className="w-full h-[50px] border-b-[1px] border-neutral-600 text-white text-sm ">Copy link</button>
        <button className="w-full h-[50px] border-b-[1px] border-neutral-600 text-white text-sm ">Embed</button>
        <button className="w-full h-[50px] border-b-[1px] border-neutral-600 text-white text-sm ">About this account</button>
        <button onClick={()=>dispatch(setIsShowAboutPostModal(false))} className="w-full h-[50px]  text-white text-sm ">Cancel</button>
      </div>
    </div>
  )
}

export default SinglePostAbout
