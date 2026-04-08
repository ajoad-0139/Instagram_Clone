import React, { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { timelinePosts } from '../Store/PostSlice'
import OddExploreComponent from '../Components/Explore/OddExploreComponent'
import EvenExploreComponent from '../Components/Explore/EvenExploreComponent'
import { setIsNotificationNav, setIsSearchNav,setNavWidth } from '../Store/UtilsSlice'

const Explore = () => {

  const currentTimelinePosts = useSelector(timelinePosts)
  const [boundary, setBoundary]=useState([]);
  const dispatch =useDispatch()

  useEffect(()=>{
    console.log(currentTimelinePosts)
    let size = currentTimelinePosts.length%5===0?currentTimelinePosts.length/5:Math.ceil(currentTimelinePosts.length/5);
    const temp=[];
    for(let i=0;i<size; i++){
      temp.push(i*5)
    }
    setBoundary(temp);
    // console.log(size, currentTimelinePosts.length)
  },[currentTimelinePosts.length])
  useEffect(()=>{
      dispatch(setNavWidth('355px'))
      dispatch(setIsSearchNav(false));
      dispatch(setIsNotificationNav(false));
    },[])
  return (
    <div className='w-full h-screen flex justify-end items-center text-white '>
      <div className="w-[83%] pt-[50px] h-screen flex justify-center items-start overflow-y-scroll ">
        <div className="w-[60%] h-auto flex gap-2 min-h-screen flex-col ">
          {
            boundary.map((item)=>{
              return item&1?
                <OddExploreComponent item={item}/>
              : <EvenExploreComponent item={item}/>
            })
          }
            
            
        </div>
      </div>
    </div>
  )
}

export default Explore
