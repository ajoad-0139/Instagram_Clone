import React, { useEffect, useRef, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { isSearchNav, navWidth } from '../../Store/UtilsSlice'
import { searchUserByName, token, usersByName } from '../../Store/UserSlice'
import { useNavigate } from 'react-router-dom'

const SearchProfile = () => {
    const searchRef = useRef(null)
    const currentNavWidth = useSelector(navWidth)
    const currentIsSearchNav = useSelector(isSearchNav);
    const currentToken = useSelector(token)
    const currentUsersByName = useSelector(usersByName)
    const dispatch = useDispatch();
    const navigate = useNavigate();
    let content=''
    const handleSearch = (e)=>{
        content+=e.key;
        if(content) dispatch(searchUserByName({content,currentToken}))
    }
  useEffect(()=>{
    console.log(currentUsersByName)
  })
  return (
    <div style={currentNavWidth==='70px'&& currentIsSearchNav?{width:'430px'}:{width:'0px', height:'0px'}} className=' border-r-[1px] border-neutral-600 transition-width fixed z-10 bg-neutral-950 w-[0px] top-0 bottom-0 left-[68px] '>
      {
        currentNavWidth==='70px' && currentIsSearchNav?
        <>
            <div className="w-full h-[160px] border-b-[1px] border-neutral-600 flex flex-col px-8 justify-between pt-7 pb-6 items-start">
                <p className='text-2xl font-bold text-neutral-200'>Search</p>
                <div className="w-full h-10 flex">
                    <input 
                    type="text" 
                    ref={searchRef}
                    onKeyDown={handleSearch}
                    placeholder='Search' 
                    className='w-full text-white pl-3 h-full flex-1 rounded-lg bg-neutral-700 outline-none placeholder:text-white '
                    />
                </div>
            </div>
            <div className="w-full flex flex-col h-[600px] pt-5 gap-2 overflow-scroll scrollbar-hidden">
                {
                    currentUsersByName?
                        currentUsersByName.map((user)=>
                            <div onClick={()=>navigate(`/profile/${user._id}`)} className='hover:bg-neutral-900 hover:cursor-pointer shrink-0 w-full h-16 flex justify-start items-center pl-5 gap-3'>
                                <div className="h-14 w-14 rounded-full bg-white">
                                    <img className='w-full h-full rounded-full object-cover' src={user.image}alt="" />
                                </div>
                                <div className="flex flex-col justify-center items-start">
                                    <p className='text-[14px] text-white'>{user.name}</p>
                                    <p className='text-[12px] text-neutral-400'>Active 1h ago</p>
                                </div>
                            </div>
                        )
                    :null
                }
            </div>
        </>
            
        :null
      }
    </div>
  )
}

export default SearchProfile
