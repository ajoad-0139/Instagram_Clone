import React, { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { allUsers, setUserBySingleId, token, user } from '../../Store/UserSlice'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faBookmark, faHeart, faComment , faShare, faSmile} from '@fortawesome/free-solid-svg-icons'
import SinglePostAbout from '../Modals/SinglePostAbout'
import { isShowAboutPostModal, setIsShowAboutPostModal, setIsShowPublicAboutPostModal } from '../../Store/UtilsSlice'
import { createPostComment, isPostDeleted, resetPostLike, setIsPostDeleted, setPostById, setPostLike, timelinePosts } from '../../Store/PostSlice'
import EmojiPicker from 'emoji-picker-react'
import { useNavigate } from 'react-router-dom'
import { Link } from 'react-router-dom'


const SinglePostComponent = ({item}) => {

    const[comment, setComment]=useState('');
    const [liked, setLiked] = useState(false);
    const [isShowEmoji, setIsShowEmoji]= useState(false);

    const navigate = useNavigate();

    const dispatch = useDispatch();
    const activeUser = useSelector(user)
    const currentAllUsers = useSelector(allUsers)
    const currentIsShowAboutPostModal = useSelector(isShowAboutPostModal)
    const currentIsPostDeleted = useSelector(isPostDeleted)
    const currentToken = useSelector(token)
    const currentUser =currentAllUsers.find((user)=>user[1]._id===item.createdBy);

    // console.log( currentUser)

    const handleLikes = ()=>{
        let f = 1;
        for(const likeItem of item.likes){
            if(likeItem===activeUser.id) { f=0; break;}
        }
        if(f) dispatch(setPostLike({currentToken, _id:item._id}));
        else dispatch(resetPostLike({currentToken, _id:item._id}));
        // else dispatch() 
    }

    const handleComment = ()=>{
        dispatch(createPostComment({currentToken, _id:item._id, content:comment}))
        setComment('')
    }

    const handleReaction =(emojiData)=>{
        const currentComment = comment?`${comment} ${emojiData.emoji}`:` ${emojiData.emoji}`
        setComment(currentComment);
    }


    useEffect(()=>{
        if(currentIsPostDeleted) {
            dispatch(setIsShowAboutPostModal(false));
            dispatch(setIsPostDeleted(false));
        }
        let f = 0;
        item.likes.forEach((likeItem)=>{
            if(likeItem===activeUser.id) f=1;
        })
        if(f) setLiked(true)
        else setLiked(false)
    })
    if(!currentUser) return <h1>loading....</h1>
  return (
    <div className=' flex flex-col ml-[20%] w-[460px] h-[700px]  border-solid border-b-[1px] border-neutral-300'>
        <div className="flex flex-col h-[570px] w-full">
            <div className="w-full h-[8%] bg-black flex justify-between items-start">
                <div className="h-full w-auto bg-black flex gap-2">
                    <Link to={`/profile/${currentUser[1]._id}`} className='w-[35px] h-[35px]  rounded-full bg-gradient-to-r from-amber-500 to-pink-500 flex justify-center items-center'>
                        <div className='w-[30px] h-[30px]  rounded-full  bg-black'>
                            <img className='w-full h-full rounded-full object-cover' src={currentUser[1].image} alt="" />
                        </div>
                    </Link>
                    <Link to={`/profile/${currentUser[1]._id}`} className="flex flex-col text-white justify-start mt-1">
                        <p className='font-semibold'>{currentUser[1].name} <span className='font-thin'>1d</span></p>
                    </Link>
                </div>
                <button onClick={()=>dispatch(setIsShowPublicAboutPostModal(item._id))} className="font-bold text-2xl text-white">...</button>
            </div>
            <div className="  h-[92%] w-full">
                <img className='w-full h-full object-cover' src={item.file} alt="" />
            </div>
        </div>
        <div className="w-full h-[130px] flex flex-col ">
            <div className="flex justify-between items-center w-full h-5  mt-1">
                <div className="h-full w-[20%] flex justify-between items-center">
                    <FontAwesomeIcon style={!liked?{color:'white'}:null} onClick={handleLikes} className='text-red-800 cursor-pointer text-xl hover:opacity-80' icon={faHeart}/>
                    <FontAwesomeIcon onClick={()=>{dispatch(setPostById(null)); dispatch(setUserBySingleId(null));navigate(`/post/${item._id}`);}} className='text-white text-xl cursor-pointer hover:opacity-80' icon={faComment}/>
                    <FontAwesomeIcon className='text-white text-xl hover:opacity-80 cursor-pointer' icon={faShare}/>
                </div>
                <FontAwesomeIcon className='text-white text-xl' icon={faBookmark}/>
            </div>
            <div className="w-full h-5 flex justify-start items-center  mt-1">
                <p className='text-white text-sm font-semibold'>{item.likes.length} likes</p>
            </div>
            <div className="w-full h-5 flex justify-start items-center gap-2 mt-1">
                <p className='text-white text-[12px] font-semibold'>{currentUser[1].name}</p>
                <p className='text-white text-[12px] '>{item.bio}</p>
            </div>
            <div className="w-full h-5 flex justify-start items-center  mt-1">
                <Link to={`/post/${item._id}`} className='text-white text-sm font-semibold'>View all {item.comments.length} comments</Link>
            </div>
            <div className="w-full h-5 flex justify-between items-center  mt-1">
                <textarea value={comment} onChange={(e)=>setComment(e.target.value)} className='text-white text-[12px] w-[85%] h-5 bg-transparent placeholder:text-neutral-300 focus:border-none focus:outline-none' placeholder='Add a comment' name="" id=""></textarea>
                <div className="w-[15%] gap-3 h-full flex items-center justify-end">
                   {
                    comment?<button onClick={handleComment} className='text-blue-600 text-[12px] font-bold'>Post</button>:null
                   }
                   <div className="relative">
                        {isShowEmoji?<EmojiPicker onEmojiClick={(e)=>handleReaction(e)} style={{width:'270px', height:'350px',position:'absolute' , bottom:'50px'}} />:null}
                        <FontAwesomeIcon onClick={()=>setIsShowEmoji(!isShowEmoji)} className='text-white cursor-pointer' icon={faSmile}/>
                   </div>
                </div>
            </div>
        </div>
    </div>
  )
}

export default SinglePostComponent
