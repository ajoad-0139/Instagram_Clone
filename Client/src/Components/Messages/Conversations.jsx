import React, { useEffect, useRef, useState } from 'react'
import SingleChatComponent from './SingleChatComponent'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import EmojiPicker from 'emoji-picker-react'
import { useSelector, useDispatch } from 'react-redux'
import { user } from '../../Store/UserSlice'
import { activeChat } from '../../Store/ChatsSlice'
import { searchUserByID } from '../../Store/UserSlice'
import { token } from '../../Store/UserSlice'
import { activeChatUsers } from '../../Store/UserSlice'
import { getMessagesByChat } from '../../Store/MessageSlice'
import { uploadMessagesByChat } from '../../Store/MessageSlice'
import { useParams } from 'react-router-dom'
import { chatMessages } from '../../Store/MessageSlice'
import SingleMessageComponent from './SingleMessageComponent'
import { appendMessage } from '../../Store/MessageSlice'
import io from 'socket.io-client'





const Conversations = () => {
  const [isShowEmoji, setIsShowEmoji] =useState(false);
  const [message, setMessage]=useState('')
  const currentActiveChat = useSelector(activeChat)
  const currentToken = useSelector(token)
  const currentActiveChatUsers = useSelector(activeChatUsers)
  const currentChatMessages = useSelector(chatMessages);
  const ENDPOINT ="http://localhost:3000"
  const [socket, setSocket]=useState(null);
  const [flag, setFlag]=useState(true)
  const scrollRef = useRef(null)

  const {id}=useParams();

  const dispatch = useDispatch()
  const currentUser = useSelector(user);


  useEffect(()=>{console.log(currentActiveChat)})
 
  useEffect(()=>{
    setSocket(io(ENDPOINT));
    
  },[])
  useEffect(()=>{
    if(flag && socket){
      socket.emit('user', currentUser)
      socket.emit('join room',id);
      console.log('user room joining ')
      setFlag(false);
    }
  })
  
  useEffect(()=>{
    const {members}=currentActiveChat?.chat;
    const tempUserIDs = members.filter((item)=>item!==currentUser.id)
    dispatch(searchUserByID({tempUserIDs,currentToken}))
    dispatch(getMessagesByChat({id, currentToken}));
    // console.log(currentActiveChat.chat._id)
    if(socket)
      socket.emit('join room',id);
  },[id])

   const handleMessageUpload = ()=>{
    const newContent = {message,chatID:id, senderID:currentUser.id}
    socket.emit('new message',newContent)
    console.log('in handleMessageUpload function')
    dispatch(uploadMessagesByChat({data:message, id, currentToken}));
    setMessage('')
  }
  
  useEffect(()=>{
      if(socket){
        socket.on('message received',(newMessage)=>{
          dispatch(appendMessage({
            content:newMessage.message,
            chatRef:newMessage.chatID,
           _id:newMessage._id,
            sender:newMessage.senderID

          }))
        })
      }
      return ()=>{
        if(socket)socket.off('message received');
      }
  })
  useEffect(()=>{
    scrollRef?.current.scrollIntoView({behavior:'smooth'});
  },[currentChatMessages.length])

  return (
    <div className='w-full h-full flex flex-col justify-start items-center'>
      <div className="w-full h-[80px] flex justify-between items-center pr-4 ">


          <div className='shrink-0 w-[200px] h-16 flex justify-start items-center pl-5 gap-3'>
              <div className="h-14 w-14 rounded-full bg-white">
                  <img className='w-full h-full rounded-full object-cover' src={currentActiveChatUsers?currentActiveChatUsers[0]?.image:""}alt="" />
              </div>
              <div className="flex flex-col justify-center items-start">
                  <p className='text-[14px]'>{currentActiveChatUsers?currentActiveChatUsers[0]?.name:null}</p>
                  <p className='text-[12px] text-neutral-400'>Active 1h ago</p>
              </div>
          </div>


        <div className="w-[110px] h-full flex justify-between items-center">
            <FontAwesomeIcon className='text-2xl hover:cursor-pointer' icon="fa-solid fa-phone" />
            <FontAwesomeIcon className='text-2xl hover:cursor-pointer' icon="fa-solid fa-video" />
            <FontAwesomeIcon className='text-2xl hover:cursor-pointer' icon="fa-solid fa-circle-info" />
        </div>
      </div>
      <div className="pb-5 w-full h-[85%] flex flex-col gap-4 px-6 overflow-y-scroll scrollbar-hidden ">
        {
          currentChatMessages.length?
            currentChatMessages.map((item)=><SingleMessageComponent key={item._id} item={item}/>)
          :null
        }
        <div ref={scrollRef}/>
      </div>
      <div className="w-full h-auto flex justify-start pl-5">
        <div className=" relative overflow-y-scroll">
          {isShowEmoji?<EmojiPicker className='absolute' style={{width:'300px', height:'350px'}}/>:null}
        </div>
        </div>
      <div className=" px-4 relative gap-2 flex justify-center items-center w-[98%] h-12 rounded-full bg-transparent border-[1px] border-neutral-400">
          <FontAwesomeIcon onClick={()=>setIsShowEmoji(!isShowEmoji)} className=' cursor-pointer text-xl' icon="fa-regular fa-face-smile" />
          <input 
            className='pl-4 h-full rounded-full bg-transparent text-white outline-none flex-1' 
            placeholder='Message...'
            type="text"
            value={message}
            onChange={(e)=>setMessage(e.target.value)} 
            />
            {
              message?
                <button onClick={handleMessageUpload} className='text-blue-600 font-semibold'>Send</button>
              :<div className='flex w-20 justify-between'>
                  <FontAwesomeIcon className=' cursor-pointer text-xl' icon="fa-solid fa-microphone" />
                  <FontAwesomeIcon className=' cursor-pointer text-xl' icon="fa-regular fa-image" />
                  <FontAwesomeIcon className='cursor-pointer text-xl' icon="fa-regular fa-heart" />
              </div>
            }
      </div>
      
    </div>
  )
}

export default Conversations
