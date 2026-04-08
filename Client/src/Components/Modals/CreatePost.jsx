import React, { useEffect, useRef, useState } from 'react'
import { useSelector ,useDispatch} from 'react-redux'
import { user } from '../../Store/UserSlice'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faLocationDot , faUserTag, faPhotoFilm,faCameraRetro} from '@fortawesome/free-solid-svg-icons'
import { faFaceSmile } from '@fortawesome/free-regular-svg-icons'
import EmojiPicker from 'emoji-picker-react'
import { postStatus, uploadPost, setPostStatus } from '../../Store/PostSlice'
import { token } from '../../Store/UserSlice'
import {useNavigate} from 'react-router-dom'
import { setIsShowCreatePostModal , isShowCreatePostModal} from '../../Store/UtilsSlice'
import { uploadStory } from '../../Store/StorySlice'
import { stories } from '../../Store/StorySlice'




const CreatePost = () => {
  const hiddenFileRef = useRef(null)
  const OutsideClickRef = useRef(null)
  const [image, setImage]=useState(null)
  const [isNext, setIsNext]=useState(false)
  const [emoji, setEmoji]=useState(null)
  const currentUser = useSelector(user)
  const [isShowEmoji, setIsShowEmoji] = useState(false)
  const [currentEmoji, setCurrentEmoji]=useState(null)
  const [bio, setBio]=useState('');
  const [file, setFile]=useState(null);
  const currentStory = useSelector(stories)
  const [isStory, setIsStory]=useState(false);

  const currentPostStatus = useSelector(postStatus)
  const currentToken = useSelector(token);
  const dispatch = useDispatch();
  const navigate = useNavigate();




  const handleFileSelect = ()=>{
    hiddenFileRef.current.click();
  }
  const handleImageUrl =(e)=>{
    const file = e.target.files[0]
    if(file){
      setFile(file)
      const fileUrl = URL.createObjectURL(file)
      setImage(fileUrl)
    }
  }
  const handlePrev =()=>{
    if(isNext) setIsNext(false)
    else setImage(null)
  }
  const handleEmojiSelect =()=>{
    setIsShowEmoji(!isShowEmoji)
  }
  const handleReaction =(emojiData)=>{
    const currentBio = bio?`${bio} ${emojiData.emoji}`:` ${emojiData.emoji}`
    setBio(currentBio);
  }
  const handleShare = ()=>{
    const data = new FormData()

    if(isStory){
      console.log('dispatching story..')
      data.append('file',file)
      dispatch(uploadStory({currentToken,data}));
    }
    else{
      data.append('text',bio)
      data.append('file',file)
      dispatch(uploadPost({data,currentToken}))
    }

  }
  

  useEffect(()=>{
    // console.log(image)
    // console.log(isShowEmoji)
    // console.log(currentEmoji,'currentEmoji')
    console.log(currentPostStatus)
    if(currentPostStatus==='success') {
      setImage(null)
      dispatch(setIsShowCreatePostModal(false))
      dispatch(setPostStatus('pending'))
      navigate(`/profile/${currentUser.id}`)
    }
  })


  useEffect(()=>{
    // console.log(currentStory)
  })
  return (
    <div style={useSelector(isShowCreatePostModal)?{display:'flex'}:{display:'none'}} className='z-20 fixed top-0 bottom-0 left-0 right-0 flex justify-center items-center backdrop-blur-md'>
      <section ref={OutsideClickRef} style={(isNext && image) ? {width:'1000px'}:null} className=' transition-width flex flex-col w-[700px] h-[700px] bg-neutral-800'>
        <nav className='w-full h-[6%] bg-black flex flex-row items-center justify-between px-3'>
            <button onClick={handlePrev} className='text-blue-500 text-sm font-semibold'>Prev</button>
            <p className='text-white font-semibold'>Create new post</p>
            {
              isNext?<button onClick={handleShare} className='text-blue-500 text-sm font-semibold '>Share</button>
                    :<button onClick={()=>setIsNext(true)} className='text-blue-500 text-sm font-semibold '>Next</button>
            }
        </nav>
        <section  className='w-full h-[94%] flex'>
            <div className='w-[700px] h-full bg-neutral-800'>
              {
                image?
                  <div className='w-full h-full'>
                    <img className='w-full h-full object-cover' src={image} alt="" />
                  </div> 
                :
                  <div className="w-full h-full flex flex-col justify-center items-center">
                    <input 
                    type="file" 
                    style={{display:'none'}}
                    ref={hiddenFileRef}
                    onChange={handleImageUrl}
                    />
                    <FontAwesomeIcon className=' mt-[-100px] mb-3 text-white w-[80px] h-auto' icon={faCameraRetro}/>
                    <p className='text-xl text-white mb-4'>Drag photos and videos here</p>
                    <button onClick={handleFileSelect} className='w-[200px] h-8 rounded-md bg-blue-500 text-white hover:bg-blue-600'>
                      <p>Select From Computer</p>
                    </button>
                  </div>
              }
            </div>
            <div style={(!isNext || !image) ? {display:'none'}:null} className="w-[300px] h-full bg-neutral-800">
              <div className=" w-full h-full flex flex-col p-3 justify-start items-start gap-3">
                <div className=" gap-3 flex justify-start items-center w-full h-8">
                  <div className="w-8 h-full rounded-full ">
                    {
                      currentUser?.image_url?<img className='w-full h-full rounded-full object-cover' src={currentUser.image_url} alt="" />:null
                    }
                  </div>
                  {
                    currentUser?.name?<p className='text-white text-[14px] font-semibold'>{currentUser.name}</p>:null
                  }
                  
                </div>
                <div className="w-full h-5 flex justify-start items-center gap-2">
                  <label onChange={()=>setIsStory(!isStory)} htmlFor="isStory" className='text-white font-semibold text-sm hover:cursor-pointer'>Share as story :</label>
                  <input onChange={()=>setIsStory(!isStory)} value={isStory} type="checkbox" id='isStory' className='h-4 w-4 rounded-full' />
                </div>
                {
                  isStory?null:
                      <>
                          <textarea onChange={(e)=>setBio(e.target.value)} value={bio} className=' w-full h-[170px] bg-transparent focus:border-none focus:outline-none text-white' name="" id=""></textarea>
                            {
                              isShowEmoji?
                                          <EmojiPicker onEmojiClick={(e)=>handleReaction(e)} style={{width:'270px', h:'auto'}} />
                                        :null 
                            }
                          <FontAwesomeIcon onClick={handleEmojiSelect} className='text-neutral-400 text-lg' icon={faFaceSmile}/>
                          <div className="flex justify-between w-full h-6">
                            <p className='text-neutral-400 text-sm'>Add Location</p>
                            <FontAwesomeIcon className='text-neutral-500' icon={faLocationDot}n/>
                          </div>
                          <div className="flex justify-between w-full h-6">
                            <p className='text-neutral-400 text-sm'>Add Collaborators</p>
                            <FontAwesomeIcon className='text-neutral-500' icon={faUserTag}n/>
                          </div>
                      
                      </>
                }
              </div>
            </div>
        </section>
      </section>
    </div>
  )
}

export default CreatePost
