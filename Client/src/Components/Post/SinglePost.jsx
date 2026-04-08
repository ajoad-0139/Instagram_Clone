import React, { useEffect, useState, useRef } from 'react'
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate, useParams } from 'react-router-dom'
import { downloadPostById, postById, posts, timelinePosts } from '../../Store/PostSlice';
import { searchSingleUserById, searchSingleUserBySingleId, token, user, userById, userBySingleId } from '../../Store/UserSlice';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { setIsShowAboutPostModal } from '../../Store/UtilsSlice';
import { setPostLike, resetPostLike } from '../../Store/PostSlice';
import EmojiPicker from 'emoji-picker-react';
import { createPostComment } from '../../Store/PostSlice';




const SinglePost = () => {
    const {id}=useParams()
    const OutsideClickRef = useRef(null)
    const [flag, setFlag] = useState(true);
    const [isShowEmoji, setIsShowEmoji]=useState(false)
    const [comment, setComment]=useState('');
    const [liked, setLiked] = useState(false);

    const dispatch = useDispatch()
    const navigate =useNavigate()
    
    const currentToken = useSelector(token)
    const currentPostById = useSelector(postById)
    const currentUserById  = useSelector(userBySingleId)
    const activeUser = useSelector(user)

    const handleLikes = ()=>{
            let f = 1;
            for(const likeItem of currentPostById.likes){
                if(likeItem===activeUser.id) { f=0; break;}
            }
            if(f) dispatch(setPostLike({currentToken, _id:currentPostById._id}));
            else dispatch(resetPostLike({currentToken, _id:currentPostById._id}));
            // else dispatch() 
        }
    const handleReaction =(emojiData)=>{
        const currentComment = comment?`${comment} ${emojiData.emoji}`:` ${emojiData.emoji}`
        setComment(currentComment);
    }
    const handleComment = ()=>{
            dispatch(createPostComment({currentToken, _id:id, content:comment}))
            setComment('')
        }

    useEffect(()=>{
        dispatch(downloadPostById({_id:id, currentToken}))
    },[])
    useEffect(()=>{
        if(currentPostById && flag){
            dispatch(searchSingleUserBySingleId({currentToken, _id:currentPostById.createdBy}))
            setFlag(false);
        }
        if(currentPostById){
            let f = 0;
            currentPostById.likes.forEach((likeItem)=>{
                if(likeItem===activeUser.id) f=1;
            })
            if(f) setLiked(true)
            else setLiked(false)
        }
        console.log(currentPostById, 'currentPost By id')
        console.log(currentUserById, 'current user by id');
    })
     useEffect(() => {
        const handleClickOutside = (event) => {
            if (OutsideClickRef.current && !OutsideClickRef.current.contains(event.target)) {
                navigate('/');
            }
        };

        document.addEventListener("mousedown", handleClickOutside);

        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
        };
    }, [navigate]);
    if(!currentPostById && !currentUserById) return <p>loading...</p>
  return (
    <div className='top-0 right-0 left-0 bottom-0 fixed z-20 backdrop-blur-md flex justify-center items-center ' >
      <div ref={OutsideClickRef} className="w-[60%] h-[90%] flex">
        <div className="w-[55%] h-full flex justify-center items-center ">
            <img className='w-full h-full object-cover' src={currentPostById?.file} alt="" />
        </div>
        <div className="w-[45%] h-full bg-neutral-800 flex flex-col justify-start ">
            <div className="w-full h-[60px]  flex justify-between items-center px-[10px] border-b-[1px] border-neutral-500">
                <div className="w-[50%] h-full flex justify-start items-center gap-3 ">
                    <div className="w-[40px] h-[40px] rounded-full ">
                        <img src={currentUserById?.image} className='w-full h-full object-cover rounded-full' alt="" />
                    </div>
                    <p className='text-sm font-semibold text-white'>{currentUserById?.name}</p>
                </div>
                <button onClick={()=>dispatch(setIsShowAboutPostModal(currentPostById._id))} className='text-white text-2xl font-semibold'>...</button>
            </div>
            <div className="w-full h-[70%] overflow-y-scroll scrollbar-hidden flex flex-col justify-start items-center border-b-[1px] border-neutral-500">
                {
                    currentPostById?.bio?
                        <div className="w-full min-h[60px]  flex justify-start items-start gap-4  px-[10px] ">
                            <div className="w-auto h-[60px] flex justify-start items-center gap-3 ">
                                <div className="w-[40px] h-[40px] rounded-full ">
                                    <img src={currentUserById?.image} className='w-full h-full object-cover rounded-full' alt="" />
                                </div>
                                <p className='text-sm font-semibold text-white'>{currentUserById?.name}</p>
                            </div>
                            <p className='text-white text-md h-auto mt-5'>{currentPostById.bio}</p>
                        </div>
                    :null
                }
                {
                    currentPostById && currentPostById.comments.length?
                        currentPostById.comments.map((item)=>
                            <div className="w-full min-h[60px]  flex justify-start items-start gap-4  px-[10px] ">
                                <div className="w-auto h-[60px] flex justify-start items-center gap-3 ">
                                    <div className="w-[40px] h-[40px] rounded-full ">
                                        <img src={item.userProfile.image} className='w-full h-full object-cover rounded-full' alt="" />
                                    </div>
                                    <p className='text-sm font-semibold text-white'>{item.userProfile.name}</p>
                                </div>
                                <p className='text-white text-md h-auto mt-5'>{item.content}</p>
                            </div>
                        )
                    :
                    <div className="w-full text-white h-full flex flex-col justify-center items-center">
                        <p className='text-xl font-semibold'>No comments yet.</p>
                        <p className='text-[12px]'>Start the conversation.</p>
                    </div>
                }
            </div>
            <div className="w-full h-[130px]  border-b-[1px] border-neutral-500 flex flex-col justify-start px-[10px] gap-3">
                <div className="flex justify-between items-center w-full h-5  mt-3 ">
                    <div className="h-full w-[25%] flex justify-between items-center">
                        <FontAwesomeIcon style={!liked?{color:'white'}:null} onClick={handleLikes} className='text-red-800 hover:bg-opacity-30 cursor-pointer text-2xl' icon="fa-solid fa-heart"/>
                        <FontAwesomeIcon className='text-white text-2xl hover:bg-opacity-30' icon="fa-regular  fa-comment"/>
                        <FontAwesomeIcon className='text-white text-2xl hover:text-neutral-500' icon="fa-solid  fa-share"/>
                    </div>
                    <FontAwesomeIcon className='text-white text-xl' icon="fa-regular fa-bookmark"/>
                </div>
                <p className='text-sm font-semibold text-neutral-100'>{currentPostById?.likes.length?`Liked by ${currentPostById?.likes.length} peoples`:null}</p>
            </div>
            <div className=" px-4 relative gap-2 flex justify-center items-center w-[full] h-[50px] bg-transparent ">
                        {
                            isShowEmoji?
                                        <EmojiPicker onEmojiClick={(e)=>handleReaction(e)} style={{width:'270px', height:'320px', position:'absolute', left:'0px', top:'-320px'}} />
                                    :null 
                        }
                      <FontAwesomeIcon onClick={()=>setIsShowEmoji(!isShowEmoji)} className=' cursor-pointer text-white text-xl' icon="fa-regular fa-face-smile" />
                      <input 
                        className='pl-4 placeholder:text-neutral-400 h-full rounded-full bg-transparent text-white outline-none flex-1' 
                        placeholder='Add a comment'
                        type="text"
                        value={comment}
                        onChange={(e)=>setComment(e.target.value)} 
                        />
                       <button onClick={handleComment} style={comment?{color:'rgb(59 130 246)'}:null} disabled={!comment} className='text-neutral-500'>post</button>
            </div>
        </div>
      </div>
    </div>
  )
}

export default SinglePost
