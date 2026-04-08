import React, { useState } from 'react'
import NavComponents from './NavComponents'
import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { setWindowSize, windowSize } from '../../Store/UtilsSlice';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faBasketball } from '@fortawesome/free-solid-svg-icons';
import { navWidth, setNavWidth } from '../../Store/UtilsSlice';
import More from '../Utils/More';



const Navbar = () => {
    const dispatch = useDispatch()
    const currentWindowSize = useSelector(windowSize)
    const currentNavWidth =useSelector(navWidth)

    const [isShowMore, setIsShowMore]=useState(false);

    const checkSize = () => {
        // dispatch(setWindowSize(window.innerWidth))
        // console.log(window.innerWidth)
        if(window.innerWidth<1355 ) dispatch(setNavWidth('70px'));
        else dispatch(setNavWidth('355px'));

  };

  useEffect(() => {
    window.addEventListener('resize', checkSize);
    return () => {
      window.removeEventListener('resize', checkSize);
    };
  }, []);


  return (
    <div style={{width:`${currentNavWidth}`}} className=' transition-width z-20 fixed top-0 bottom-0 text-white left-0 w-[355px] bg-black flex flex-col justify-between items-start py-8 pl-4 border-solid border-r-[1px] border-neutral-500'>
      {
        currentNavWidth==='355px'?
              <p style={{fontFamily:'Cookie'}} className='ml-3 font-thin text-4xl '>Instagram</p>
        :   <FontAwesomeIcon className='text-3xl ml-2' icon="fa-brands fa-instagram" />
      }
      <NavComponents/>
      <button onClick={()=>setIsShowMore(!isShowMore)} className="relative w-[90%] pl-[10px] h-[50px] flex justify-start items-center hover:bg-neutral-800 rounded-lg">
        {
          isShowMore?<More/>:null
        }
        <div  className='w-[70px] h-full flex justify-between items-center'>
          <FontAwesomeIcon icon="fa-solid fa-bars" className='text-2xl' />
          {
            currentNavWidth==='355px'?
            <p className='font-semibold'>More</p>
            :null
          }
        </div>
      </button>
    </div>
  )
}

export default Navbar
