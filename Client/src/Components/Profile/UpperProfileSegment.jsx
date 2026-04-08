import React, { useEffect, useState } from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faGear, faTh ,faBookmark , faUserTag, faClapperboard} from '@fortawesome/free-solid-svg-icons'
import { Link } from 'react-router-dom'
import { followersForOthers, followingsForOthers, isCurrentFollowingAndFollowerNotActiveUser, setIsCurrentFollowingAndFollowerNotActiveUser, setIsShowProfilePictureModal } from '../../Store/UtilsSlice'
import { useDispatch ,useSelector} from 'react-redux'
import { user } from '../../Store/UserSlice'
import { useParams } from 'react-router-dom'
import { allUsers } from '../../Store/UserSlice'
import { token } from '../../Store/UserSlice'
import { uploadFollower } from '../../Store/UtilsSlice'
import { posts } from '../../Store/PostSlice'
import { followers, followings } from '../../Store/UtilsSlice'

// import {} from '@fortawesome/free-regular-svg-icons'

const UpperProfileSegment = () => {
  const [active, setActive]=useState(1);
  const [isFollowing, setIsFollowing]=useState(false);


  const dispatch = useDispatch()
  const activeUser = useSelector(user);
  const currentAllUsers = useSelector(allUsers)
  const [currentUser, setCurrentUser]=useState(null);
  const currentToken = useSelector(token);
  const currentPosts =useSelector(posts);
  const currentFollowings =useSelector(followings);
  const currentFollowers =useSelector(followers);

  const currentFollowingsForOther = useSelector(followingsForOthers)
  const currentFollowersForOther = useSelector(followersForOthers)
  
  const currentIsCurrentFollowingAndFollowerNotActiveUser= useSelector(isCurrentFollowingAndFollowerNotActiveUser)

  const {id}=useParams();




  const handleProfilePicture = ()=>{
    dispatch(setIsShowProfilePictureModal(true));
  }
  const handleFollowingAndFollower =()=>{
    dispatch(uploadFollower({currentToken,id}))
  }

  useEffect(()=>{
    console.log(currentFollowings, 'current following check')
    let f=0;
    currentFollowings.forEach((item)=>{
      if(item===id) {f=1}
    })
    if(f) setIsFollowing(true)
    else setIsFollowing(false);
  }, [currentFollowings.length]);
  useEffect(()=>{
    // console.log(id, currentAllUsers)
    
      currentAllUsers.map((item)=>{if(item[1]._id===id) setCurrentUser(item[1])})
      if(id!==activeUser.id && !currentIsCurrentFollowingAndFollowerNotActiveUser ){
        dispatch(setIsCurrentFollowingAndFollowerNotActiveUser(true))
      }
    // console.log(currentUser,'in profile upper segment', id)
  })
  if(!currentUser) return <p className='text-white font-bold'>loading...</p>
  return (
    <div className='w-[850px] h-[450px] bg-black flex flex-col justify-start items-start '>
      <section className='w-[670px] h-[50%]  flex justify-between items-center pl-4'>
        <div onClick={handleProfilePicture} className=' cursor-pointer w-[150px] h-[150px] rounded-full bg-white'>
            <img className='w-full h-full rounded-full object-cover' src={currentUser.image_url?currentUser.image_url:currentUser.image} alt="" />
        </div>
        <div className=' w-[430px] h-full flex flex-col justify-start items-start gap-5 pt-3'>
            <div className="w-full h-auto flex justify-between items-center">
                <p className=' text-xl mr-2'>{currentUser?.name}</p>
                {
                  activeUser.id===id?
                  <>
                    <button className='font-bold text-white bg-neutral-700 rounded-lg h-full px-3 py-1'>Edit Profile</button>
                    <button className='font-bold text-white bg-neutral-700 rounded-lg h-full px-3 py-1'>View archive</button>
                    <FontAwesomeIcon icon={faGear} className='text-2xl'/>
                  </>
                  : isFollowing?
                    <button onClick={handleFollowingAndFollower} className=' mr-[120px] w-[150px] h-6 rounded-md bg-neutral-500 hover:bg-neutral-600 text-white font-semibold text-md'>Following...</button>
                  :<button onClick={handleFollowingAndFollower} className=' mr-[120px] w-[150px] h-6 rounded-md bg-blue-500 hover:bg-blue-600 text-white font-semibold text-md'>Follow</button>
                }
            </div>
            <div className="w-[70%] flex justify-between items-center">
              <p><span className='mr-1 text-lg'>{currentPosts?.length}</span>posts</p>
              <p><span className='mr-1 text-lg'>{activeUser.id===id?currentFollowers.length:currentFollowersForOther.length}</span>followers</p>
              <p><span className='mr-1 text-lg'>{activeUser.id===id?currentFollowings.length:currentFollowingsForOther.length}</span>following</p>
            </div>
            <div className="font-semibold">
              {currentUser?.name}
            </div>
            <div className="mt-[-20px]">
              <button className='px-3 py-1 rounded-xl bg-neutral-700 text-[12px]'>{currentUser.name}</button>
            </div>
            <div className="mt-[-18px]">
              ?
            </div>
        </div>
      </section>
      <section className='w-full h-[50%]  flex flex-col'>
        <div className="h-[73%] w-full flex justify-between items-start">
            <div className="w-full h-24  flex justify-start items-center">
              <div className="h-full w-[96px] rounded-full bg-neutral-600 flex justify-center items-center">
                <img className='h-[95%] w-[95%] rounded-full object-cover' src="https://i.pinimg.com/474x/88/53/a1/8853a145e983e5a9c6bd560d45312d65.jpg" alt="" /> 
              </div>
              <div className="ml-10 h-full w-[96px] rounded-full bg-neutral-600 flex justify-center items-center">
                <div className="h-[95%] w-[95%] rounded-full bg-black justify-center items-center p-[2px]">
                    <button className='h-full w-full bg-neutral-800 rounded-full flex  justify-center items-center'>
                      <p className='text-[80px] font-extralight mt-[-15px] text-neutral-500'>+</p>
                    </button>
                </div>
              </div>
            </div>
        </div>
        <nav className='w-full h-[27%]  border-t-2 border-neutral-500  flex justify-center items-center gap-[60PX]'>
          

          <Link onClick={()=>setActive(1)} style={active===1?{}:{border:'none'}} className='h-full border-t-2 mt-[-2px] border-white flex justify-center items-center gap-1' to={`/profile/${id}`}>
              <FontAwesomeIcon className='text-sm' icon={faTh}/>
              <p className='text-[12px] font-semibold '>POSTS</p>
          </Link>
          <Link onClick={()=>setActive(2)} style={active===2?{}:{border:'none'}}  to={'reels'} className='h-full border-t-2 mt-[-2px] border-white flex justify-center items-center gap-1'>
              <FontAwesomeIcon className='text-sm' icon={faClapperboard}/>
              <p className='text-[12px] font-semibold '>REELS</p>
          </Link>
          <Link onClick={()=>setActive(3)} style={active===3?{}:{border:'none'}}  to={'saved'} className='h-full border-t-2 mt-[-2px] border-white flex justify-center items-center gap-1'>
              <FontAwesomeIcon className='text-sm' icon={faBookmark}/>
              <p className='text-[12px] font-semibold '>SAVED</p>
          </Link>
          <Link onClick={()=>setActive(4)} style={active===4?{}:{border:'none'}}  to={'tagged'} className='h-full border-t-2 mt-[-2px] border-white flex justify-center items-center gap-1'>
              <FontAwesomeIcon className='text-sm' icon={faUserTag}/>
              <p className='text-[12px] font-semibold '>TAGGED</p>
          </Link>
        </nav>
      </section>
    </div>
  )
}

export default UpperProfileSegment
