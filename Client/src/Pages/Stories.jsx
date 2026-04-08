import React, { useEffect, useState } from 'react'
import SingleStoryComponent from '../Components/Stories/SingleStoryComponent'
import { useNavigate, useParams } from 'react-router-dom';
import { temp } from '../Dummy/day';
import { useDispatch, useSelector } from 'react-redux';
import { followings } from '../Store/UtilsSlice';
import { getStories } from '../Store/StorySlice';
import { token } from '../Store/UserSlice';
import { stories } from '../Store/StorySlice';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';

const Stories = () => {
  const [translate, setTranslate]=useState(0);
  const {id}=useParams();
  const dispatch = useDispatch()
  const currentFollowings = useSelector(followings)
  const currentToken = useSelector(token)
  const currentStories = useSelector(stories)
  const navigate = useNavigate()
  const handleGoRight = ()=>{
    for(let i=0; i<currentStories.length;i++){
      if(currentStories[i]._id===id && i!==0) {setTranslate(translate+200+36);
      navigate(`/stories/${currentStories[i-1]._id}`)}
      // console.log(currentStories[i])
    }
  }
  const handleGoLeft =()=>{
    for(let i=0; i<currentStories.length;i++){
      if(currentStories[i]._id===id && i!==currentStories.length-1) {setTranslate(translate-200-36);
      navigate(`/stories/${currentStories[i+1]._id}`)}
      // console.log(currentStories[i])
    }
  }
  useEffect(()=>{
    console.log('inside useEffect')
    let cnt=0;
    currentStories.forEach((item)=>{
      if(String(item._id)===id) setTranslate(cnt*200*-1-(cnt*36))
      cnt++;
    })
  },[currentStories.length])
  useEffect(()=>{
    // console.log(translate, id)
    console.log(translate);
    // dispatch(getStories({currentFollowings, currentToken}))
  },[])
  return (
    <div className='fixed top-0 bottom-0 left-0 right-0 bg-black flex justify-end overflow-hidden'>
      <div className="absolute w-[58.2%] h-full flex justify-start items-center gap-[36px] ">
        <p style={{fontFamily:'Cookie'}} className='ml-3 font-thin text-4xl fixed left-5 top-5 text-white'>Instagram</p>
        <FontAwesomeIcon onClick={()=>navigate('/')} icon="fa-solid fa-xmark" className=' cursor-pointer fixed text-white font-semibold text-3xl top-5 right-5'/>
        <FontAwesomeIcon icon="fa-solid fa-chevron-right"  className='hover:cursor-pointer text-white text-3xl right-[34%] fixed z-[10000]' onClick={handleGoLeft}/>
        <FontAwesomeIcon icon="fa-solid fa-chevron-left"  className='hover:cursor-pointer text-white text-3xl left-[40%] fixed z-[10000]' onClick={handleGoRight}/>
        {/* <button className='text-red-600 text-3xl right-[33%] fixed z-[10000]' onClick={handleGoRight}>Right</button> */}
        {/* <button className='text-red-600 text-3xl left-[39%] fixed z-[10000]' onClick={handleGoLeft}>Left</button> */}
        {
          currentStories?.map((item, index)=><SingleStoryComponent translate={translate} index={index} item={item}/>)
        }
      </div>
    </div>
  )
}

export default Stories
