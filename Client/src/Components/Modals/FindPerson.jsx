import React, { useEffect, useRef, useState } from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { useDispatch ,  useSelector} from 'react-redux'
import { setIsShowFindPersonModal } from '../../Store/UtilsSlice'
import { token, searchUserByName } from '../../Store/UserSlice'
import { usersByName , setUsersByName} from '../../Store/UserSlice'
import { getSingleChat } from '../../Store/ChatsSlice'
import { activeChat } from '../../Store/ChatsSlice'
import { useNavigate } from 'react-router-dom'



const FindPerson = () => {

    const inputRef = useRef(null)

    const dispatch = useDispatch()
    const currentToken = useSelector(token)
    const currentUsersByName = useSelector(usersByName)
    const currentActiveChat = useSelector(activeChat)
    const [selectedUsers, setSelectedUsers]=useState([]);
    const navigate = useNavigate();
    let content ='';

    const handleSearchUser = (e)=>{
        content+=e.key
        if(content)
            dispatch(searchUserByName({currentToken, content}))
    }
    const handleExit =()=>{
        dispatch(setUsersByName([]));
        dispatch(setIsShowFindPersonModal(false))
    }
    const handleSelectedUsers =(item)=>{
        // content='';
        setSelectedUsers([...selectedUsers,item]);
        // dispatch(searchUserByName([]));
    }
    const handleUnselectUsers =(item)=>{
        const newUsers = selectedUsers.filter((user)=>user._id!==item._id)
        setSelectedUsers(newUsers);
    }
    const handleChat = ()=>{
        const users = selectedUsers.map((item)=>`${item._id}`);
        dispatch(getSingleChat({currentToken, users}));
    }
    useEffect(()=>{
        if(currentActiveChat){
            console.log(currentActiveChat)
            dispatch(setIsShowFindPersonModal(false))
            navigate(`/messages/${currentActiveChat.chat._id}`)
        }
    })
  return (
    <div className='z-[100] fixed top-0 bottom-0 left-0 right-0 flex justify-center items-center backdrop-blur-md'>
      <div className="w-[500px] h-[600px] rounded-xl flex flex-col justify-start  bg-neutral-800">
        <div className=" border-b-[1px] border-neutral-600 px-3 w-full h-11 flex items-center  rounded-t-xl">
            <div className="flex-1 flex justify-center items-center">
                <p className='text-white font-bold text-md'>New message</p>
            </div>
            <FontAwesomeIcon onClick={handleExit} className='text-xl cursor-pointer' icon="fa-solid fa-xmark" />
        </div>
        <div className="flex items-center h-10 border-b-[1px] border-neutral-600">
            <p className='text-white font-bold text-md mx-3'>To:</p>
            <div className="flex w-auto gap-1 h-full justify-center items-center mr-3">
                {
                    selectedUsers?
                        selectedUsers.map((item)=>
                            <div key={item._id} className="px-3 gap-1 h-[80%] flex justify-center items-center text-[12px] rounded-2xl bg-white text-black">
                                <p>{item.name}</p>
                                <FontAwesomeIcon onClick={()=>handleUnselectUsers(item)} className='text-lg cursor-pointer' icon="fa-solid fa-xmark" />
                            </div>
                        )
                    :null
                }
            </div>
            <input 
            ref={inputRef}
            onKeyDown={handleSearchUser}
            type="text"
            placeholder='Search...'
            className='flex-1 outline-none h-full bg-transparent placeholder:text-neutral-400 ' 
            />
        </div>
        <div className="w-full self-center h-[450px] py-2 flex flex-col gap-1 overflow-scroll scrollbar-hidden">
            {
                currentUsersByName?
                    currentUsersByName.map((item)=>
                    <div key={item._id} onClick={()=>handleSelectedUsers(item)} className="w-full gap-3 px-4 h-11 shrink-0 hover:bg-neutral-700 hover:cursor-pointer flex justify-start items-center">
                        <div className="w-9 h-9 rounded-full bg-white">
                            <img className='w-full h-full rounded-full object-cover' src={item.image} alt="" />
                        </div>
                        <p>{item.name}</p>
                    </div>
                    )
                :<p>No accounts found</p>
            }
            
        </div>
        <button onClick={handleChat} className='w-[95%] self-center h-11 bg-blue-800 hover:bg-blue-700 rounded-xl mt-2'>Chat</button>
      </div>
    </div>
  )
}

export default FindPerson
