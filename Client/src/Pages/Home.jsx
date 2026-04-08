import React, { useEffect, useState } from 'react'
import HomeDays from '../Components/Home/HomeDays'
import HomePosts from '../Components/Home/HomePosts'
import HomeSuggested from '../Components/Home/HomeSuggested'
import { useSelector, useDispatch } from 'react-redux'
import { getAllUsers, allUsers, setUser } from '../Store/UserSlice'
import { token } from '../Store/UserSlice'
import { downloadAllFollower, downloadAllFollowing, followings, isCurrentFollowingAndFollowerNotActiveUser, isLogout, setIsCurrentFollowingAndFollowerNotActiveUser, setIsLogout, setIsSearchNav } from '../Store/UtilsSlice'
import { downloadTimelinePosts } from '../Store/PostSlice'
import { setNavWidth } from '../Store/UtilsSlice'
import { getStories } from '../Store/StorySlice'




const Home = () => {

  const currentToken = useSelector(token);
  const currentAllUsers =useSelector(allUsers)
  const currentFollowings=useSelector(followings)
  const currentIsLogout = useSelector(isLogout)
  const currentIsCurrentFollowingAndFollowerNotActiveUser= useSelector(isCurrentFollowingAndFollowerNotActiveUser)
  const dispatch =useDispatch()
  const [flag, setFlag]=useState(true)
  

  useEffect(()=>{
    // console.log(currentFollowings, 'current following in home use effect')
    const user = JSON.parse(localStorage.getItem('currentUser'));
    if(user)
      dispatch(setUser(user))
    if(!currentAllUsers.length) dispatch(getAllUsers({currentToken}))
    
    
  },[])
  useEffect(()=>{
    
  },[currentFollowings.length])
  useEffect(()=>{
    if(currentIsLogout){
      dispatch(setIsLogout(false))
      localStorage.clear()
      location.reload();
    }
    console.log(currentIsCurrentFollowingAndFollowerNotActiveUser, 'currentiscurrent')
    if(currentIsCurrentFollowingAndFollowerNotActiveUser){
      dispatch(downloadAllFollower({currentToken}))
      dispatch(downloadAllFollowing({currentToken}))
      dispatch(setIsCurrentFollowingAndFollowerNotActiveUser(false));
    }
    if(currentFollowings.length && !currentIsCurrentFollowingAndFollowerNotActiveUser)
    { 
      dispatch(downloadTimelinePosts({currentToken, currentFollowings}))
      dispatch(getStories({currentFollowings, currentToken}))
      // setFlag(false);
    }
  })
  return (
    <div className='min-h-screen w-full  flex justify-center gap-16'>
      <div className='w-[800px] h-full bg-black flex flex-col justify-start items-end pt-5 pr-7 gap-7'>
        <HomeDays/>
        <HomePosts/>
      </div>
      <div className="w-[300px] min-h-screen  pt-8 flex flex-col">
        <HomeSuggested/>
      </div>
    </div>
  )
}

export default Home
