import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import React, { useEffect, useState } from 'react'
import SingleChatComponent from './SingleChatComponent'
import { useSelector,useDispatch } from 'react-redux'
import { searchSingleUserById, user } from '../../Store/UserSlice'
import { getAllActiveChats , allActiveChats} from '../../Store/ChatsSlice'
import { token } from '../../Store/UserSlice'





const Chats = () => {

  const dispatch = useDispatch();
  const currentUser = useSelector(user);
  const currentToken = useSelector(token);
  const [flag, setFlag]=useState(true)
  const currentAllActiveChats = useSelector(allActiveChats);


  useEffect(()=>{
    dispatch(getAllActiveChats({currentToken}));
  },[])
  useEffect(()=>{
    const IDS = [];
    if(flag && currentAllActiveChats.length) {
      currentAllActiveChats.forEach((item)=>{
        if(item.members.length<3){
          item.members.forEach((userID)=>{
            if(userID!==currentUser.id) IDS.push(userID)
          })
        }
      })
      dispatch(searchSingleUserById({currentToken, IDS}))
      setFlag(false);
    }
  })
  return (
    <div className='w-full h-full pl-[71px] border-r-[1px] border-neutral-400'>
      <div className="w-full h-full flex flex-col justify-start items-center">
        <div className=" pl-5 w-full h-[70px] flex justify-between items-center bg-black pr-6">
            <div className="w-auto h-7 flex justify-between items-center">
                <p className='font-bold'>{currentUser.name}</p>
                <FontAwesomeIcon className='text-xl ml-2 cursor-pointer' icon="fa-solid fa-chevron-down" />
            </div>
                <FontAwesomeIcon className='text-2xl' icon="fa-solid fa-pen-to-square" />
        </div>
        <div className=" scrollbar-hidden pb-4 w-full h-full gap-2 flex flex-col overflow-y-scroll ">
            <div className=" shrink-0 pl-5 w-full h-[140px] flex flex-col justify-end items-start">
                <div className="w-[80px] h-[80px] relative rounded-full flex bg-white">
                    <img className=' w-full h-full rounded-full object-cover' src={currentUser.image_url} alt="" />
                    <div className="absolute  w-16 h-10 rounded-2xl bg-neutral-500  left-[8px] top-[-30px]"></div>
                </div>
                <p className='ml-2 mt-1 text-[14px] text-neutral-500'>Your note</p>
            </div>
            <div className=" shrink-0 pl-5 w-full h-9 flex justify-between items-center pr-5">
                <p className='font-bold'>Messages</p>
                <button className='text-neutral-300 text-[13px] font-bold'>Requests</button>
            </div>

            {
              currentAllActiveChats?
                currentAllActiveChats.map((item)=><SingleChatComponent key={item._id} item={item}/>):null
            }
            
        </div>
      </div>
    </div>
  )
}

export default Chats
