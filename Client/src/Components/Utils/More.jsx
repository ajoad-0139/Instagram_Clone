import React from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { useNavigate } from 'react-router-dom'
import { useDispatch } from 'react-redux';
import { setIsLogout } from '../../Store/UtilsSlice';

const More = () => {
    const navigate = useNavigate();
    const dispatch = useDispatch();

    const handleLogout = ()=>{
        dispatch(setIsLogout(true))
        navigate('/')
    }
  return (
    <div className='w-[250px] h-[400px] bg-neutral-800 flex flex-col  absolute top-[-410px] gap-1 rounded-xl p-2'>
        <button className='w-full h-[50px] hover:bg-neutral-700 rounded-lg flex justify-start items-center pl-[15px]'>
            <FontAwesomeIcon icon="fa-solid fa-gear" />
            <p className='text-[14px] ml-3'>Settings</p>
        </button>
        <button className='w-full h-[50px] hover:bg-neutral-700 rounded-lg flex justify-start items-center pl-[15px]'>
            <FontAwesomeIcon icon="fa-regular fa-image" />
            <p className='text-[14px] ml-3'>Your Activity</p>
        </button>
        <button className='w-full h-[50px] hover:bg-neutral-700 rounded-lg flex justify-start items-center pl-[15px]'>
            <FontAwesomeIcon icon="fa-regular fa-bookmark" />
            <p className='text-[14px] ml-3'>Saved</p>
        </button>
        <button className='w-full h-[50px] hover:bg-neutral-700 rounded-lg flex justify-start items-center pl-[15px]'>
            <FontAwesomeIcon icon="fa-solid fa-moon" />
            <p className='text-[14px] ml-3'>Switch appearance</p>
        </button>
        <button className=' mb-1  w-full h-[50px] hover:bg-neutral-700 rounded-lg flex justify-start items-center pl-[15px]'>
            <FontAwesomeIcon icon="fa-solid fa-circle-exclamation" />
            <p className='text-[14px] ml-3'>Report a problem</p>
        </button>
        <div className="w-full h-[8px] mt-[-4px] mb-[-4px] bg-neutral-700"></div>
        <button className=' my-1 w-full h-[50px] hover:bg-neutral-700 rounded-lg flex justify-start items-center pl-[15px]'>
            <p className='text-[14px]'>Switch accounts</p>
        </button>
        <div className="w-full h-[2px] mt-[-4px] mb-[-4px] bg-neutral-700"></div>
        <button onClick={handleLogout} className=' mt-1 w-full h-[50px] hover:bg-neutral-700 rounded-lg flex justify-start items-center pl-[15px]'>
            <p className='text-[14px]'>Log out</p>
        </button>
    </div>
  )
}

export default More
