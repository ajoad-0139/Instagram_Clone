import React, { useEffect } from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import {faHouse, faMagnifyingGlass,faCompass, faMessage, faClapperboard} from '@fortawesome/free-solid-svg-icons'
import {faHeart, faSquarePlus} from '@fortawesome/free-regular-svg-icons'
import { Link, useNavigate } from 'react-router-dom'
import { useSelector , useDispatch} from 'react-redux'
import { user } from '../../Store/UserSlice'
import { isNotificationNav, isSearchNav, setIsNotificationNav, setIsSearchNav, setIsShowCreatePostModal } from '../../Store/UtilsSlice'
import { windowSize, navWidth , setNavWidth} from '../../Store/UtilsSlice'


const NavComponents = () => {

    const currentWindowSize = useSelector(windowSize);
    const currentNavWidth = useSelector(navWidth)
    const currentUser = useSelector(user)
    const dispatch = useDispatch();
    const navigate = useNavigate()
    const currentIsSearchNav = useSelector(isSearchNav)
    const currentIsNotificationNav = useSelector(isNotificationNav)

    const handleCreate =()=>{
        dispatch(setIsShowCreatePostModal(true))
    }
    const handleSearch = ()=>{
        dispatch(setIsSearchNav(!currentIsSearchNav))
        dispatch(setIsNotificationNav(false))
        if(currentIsSearchNav) dispatch(setNavWidth('355px'))
        else dispatch(setNavWidth('70px'))
        // currentIsSearchNav?dispatch(setNavWidth('70px')):dispatch(setNavWidth('355px'))
    }

    const handleHome = ()=>{
        dispatch(setNavWidth('355px'))
        dispatch(setIsSearchNav(false));
        dispatch(setIsNotificationNav(false));
    }

    const handleNotification = ()=>{
        if(currentIsNotificationNav){
            dispatch(setIsNotificationNav(false));
            dispatch(setNavWidth('355px'));
            return;
        }
        dispatch(setIsNotificationNav(true));
        dispatch(setNavWidth('70px'));
        dispatch(setIsSearchNav(false));
        
    }
    
    
  return (
    <div  className=" transition-width w-[90%] h-[80%] flex flex-col gap-2">
        <Link to={'/'}>
            <div onClick={handleHome} className="flex w-full h-12 gap-4 bg-black rounded-md hover:bg-neutral-900 cursor-pointer justify-start items-center pl-2">
                <FontAwesomeIcon icon={faHouse} size='lg'/>
                <p style={currentNavWidth==='70px'?{display:'none'}:null} className='text-md font-semibold'>Home</p>
            </div>
        </Link>
        <Link >
            <div onClick={handleSearch} className="flex w-full h-12 gap-4 bg-black rounded-md hover:bg-neutral-900 cursor-pointer justify-start items-center pl-2">
                <FontAwesomeIcon icon={faMagnifyingGlass} size='lg' />
                <p style={currentNavWidth==='70px'?{display:'none'}:null} className='text-md '>Search</p>
            </div>
        </Link>
        <Link to={'/explore'}>
            <div className="flex w-full h-12 gap-4 bg-black rounded-md hover:bg-neutral-900 cursor-pointer justify-start items-center pl-2">
                <FontAwesomeIcon icon={faCompass} size='lg' />
                <p style={currentNavWidth==='70px'?{display:'none'}:null} className='text-md  '>Explore</p>
            </div>
        </Link>
        <Link>
            <div className="flex w-full h-12 gap-4 bg-black rounded-md hover:bg-neutral-900 cursor-pointer justify-start items-center pl-2">
                <FontAwesomeIcon icon={faClapperboard} size='lg' />
                <p style={currentNavWidth==='70px'?{display:'none'}:null} className='text-md'>Reels</p>
            </div>
        </Link>
        <Link to={'/messages'}>
            <div className="flex w-full h-12 gap-4 bg-black rounded-md hover:bg-neutral-900 cursor-pointer justify-start items-center pl-2">
                <FontAwesomeIcon icon={faMessage} size='lg' />
                <p style={currentNavWidth==='70px'?{display:'none'}:null} className='text-md'>Messages</p>
            </div>
        </Link>
        <button onClick={handleNotification}>
            <div className="flex w-full h-12 gap-4 bg-black rounded-md hover:bg-neutral-900 cursor-pointer justify-start items-center pl-2">
                <FontAwesomeIcon icon={faHeart} size='lg' />
                <p style={currentNavWidth==='70px'?{display:'none'}:null} className='text-md '>Notifications</p>
            </div>
        </button>
        <button onClick={handleCreate}>
            <div className="flex w-full h-12 gap-4 bg-black rounded-md hover:bg-neutral-900 cursor-pointer justify-start items-center pl-2">
                <FontAwesomeIcon icon={faSquarePlus} size='lg' />
                <p style={currentNavWidth==='70px'?{display:'none'}:null} className='text-md '>Create</p>
            </div>
        </button>
        <Link to={`/profile/${currentUser.id}`}>
            <div className="flex w-full h-12 gap-4 bg-black rounded-md hover:bg-neutral-900 cursor-pointer justify-start items-center pl-2">
                <div className='w-[24px] h-[24px] rounded-full border-solid border-white border-[2px]'>
                    <img className=' rounded-full h-full w-full object-cover' src={currentUser.image_url} alt="" />
                </div>
                <p style={currentNavWidth==='70px'?{display:'none'}:null} className='text-md'>Profile</p>
            </div>
        </Link>    
    </div>
  )
}

export default NavComponents
