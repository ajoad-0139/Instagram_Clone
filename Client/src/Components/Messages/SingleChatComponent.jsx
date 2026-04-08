import React, { useEffect , useState} from 'react'
import {  user } from '../../Store/UserSlice'
import { useSelector , useDispatch} from 'react-redux'
import { userById } from '../../Store/UserSlice'
import { setActiveChat, activeChat } from '../../Store/ChatsSlice'
import { useNavigate } from 'react-router-dom'
import { token } from '../../Store/UserSlice'
import { getSingleChat } from '../../Store/ChatsSlice'




const SingleChatComponent = ({ item}) => {

    const currentUserById = useSelector(userById);
    const currentActiveChat =useSelector(activeChat);
    const currentToken = useSelector(token);
    const currentUser = useSelector(user);
    const [recentUser, setRecentUser]=useState(null);
    const [flag, setFlag]=useState(true);
    const dispatch = useDispatch();
    const navigate = useNavigate();


    const handleActiveChat= ()=>{
      const users=item.members.filter((itemID)=>itemID!==currentUser.id);
      // const users=[]
      // item.members.forEach((itemID)=>{
      //   if(itemID!==currentUser.id) users.push(itemID);
      // })
      // console.log(users, currentUser);
      // dispatch(setActiveChat(null));
      dispatch(setActiveChat({...item}));      
    }
    useEffect(()=>{
      console.log(currentActiveChat, 'current active chat in single chat component')
      if(currentActiveChat){
        if(currentActiveChat.chat._id===item._id && flag){
          setFlag(false);
          navigate(`/messages/${currentActiveChat.chat._id}`)
        }
        else if(currentActiveChat.chat._id!==item._id){
          if(!flag) setFlag(true);
        }
        // console.log('test')
      }
    })

    useEffect(()=>{
      if(item && item.members.length<3 && currentUserById?.length && !recentUser){
        item.members.forEach((_id)=>{
          currentUserById.forEach((user)=>{
            if(user._id===_id) {setRecentUser(user);}
          })
        })
      }
    })

    return (
    <div onClick={handleActiveChat} className='hover:bg-neutral-900 hover:cursor-pointer shrink-0 w-full h-16 flex justify-start items-center pl-5 gap-3'>
        <div className="h-14 w-14 rounded-full bg-white">
            <img className='w-full h-full rounded-full object-cover' src={recentUser?recentUser.image:""}alt="" />
        </div>
        <div className="flex flex-col justify-center items-start">
            <p className='text-[14px]'>{recentUser?recentUser.name:null}</p>
            <p className='text-[12px] text-neutral-400'>Active 1h ago</p>
        </div>
    </div>
  )
}

export default SingleChatComponent
