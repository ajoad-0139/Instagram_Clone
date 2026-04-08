import React, { useState } from 'react'
import SingleDayComponent from './SingleDayComponent'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faArrowRight } from '@fortawesome/free-solid-svg-icons'
import { useSelector } from 'react-redux'
import { stories } from '../../Store/StorySlice'

const HomeDays = () => {
  const [translate, setTranslate] =useState(0)
  const currentStories = useSelector(stories)
  return (
    <div className="w-[620px] h-[90px] flex justify-end overflow-hidden relative">
      <div className=" absolute z-10 right-3 top-[20%] flex bg-transparent  justify-end items-center mb-3">
              <button onClick={()=>setTranslate(translate+224)} className='text-white '><FontAwesomeIcon icon={faArrowRight}/></button>
      </div>
      {
        currentStories?.map((item)=><SingleDayComponent translate={translate} item={item}/>)
      }
    </div>
  )
}

export default HomeDays
