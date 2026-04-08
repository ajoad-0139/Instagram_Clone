import React, { useEffect, useRef, useState } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { isShowProfilePictureModal } from '../../Store/UtilsSlice'
import { setIsShowProfilePictureModal } from '../../Store/UtilsSlice'
import { uploadProfilePicture } from '../../Store/UserSlice'
import { token } from '../../Store/UserSlice'
import { user } from '../../Store/UserSlice'
import { clearUploadStatus ,uploadStatus} from '../../Store/UserSlice'
import { setUploadStatus } from '../../Store/UserSlice'

const ProfilePictureModal = () => {
  console.log(useSelector(isShowProfilePictureModal))
  const currentUser = useSelector(user)
  const fileRef = useRef(null)
  const [image, setImage] =useState(null);
  const isShowModal =useSelector(isShowProfilePictureModal)
  const currentToken = useSelector(token)
  const dispatch = useDispatch();
  const currentUploadStatus = useSelector(uploadStatus)

  const handleSelect =()=>{
    fileRef.current.click();
  }
  const handleUpload =()=>{
    const data = new FormData()
    data.append('file', image)
    
    dispatch(clearUploadStatus())
    dispatch(uploadProfilePicture({data, currentToken}))
  }
  const handleCancel = ()=>{
    dispatch(setIsShowProfilePictureModal(false));
  }
  useEffect(()=>{
    console.log(image)
    if(currentUploadStatus) {
      handleCancel()
      dispatch(setUploadStatus(false))
      setImage(null)
    }
  })
  return (
    <div style={{display:isShowModal?'flex':'none'}} className='fixed top-0 bottom-0 left-0 right-0 flex justify-center items-center backdrop-blur-md z-50'>
      <input type="file" 
        ref={fileRef}
        style={{display:'none'}}
        onChange={(e)=>setImage(e.currentTarget.files[0])}
      />
      <section className='w-[400px] h-[325px] flex flex-col bg-neutral-700 rounded-xl'>
        <div className="w-full h-32 border-solid border-b-[1px] border-neutral-500 rounded-t-xl flex flex-col justify-start items-center">
          <div className="rounded-full w-14 h-14 mt-2 bg-black">
            <img className='rounded-full w-full h-full object-cover' src={currentUser?.image_url} alt="" />
          </div>
          <p className='text-xl '>Synced profile photo</p>
          <p className='text-neutral-400'>Instagram, Facebook</p>
        </div>
        {
          image?
          <button onClick={handleUpload} className="w-full h-12 border-solid border-b-[1px] border-neutral-500">
            <p className='text-green-500 font-semibold text-sm'>Upload Photo</p>
          </button>
          
        :
          <button onClick={handleSelect} className="w-full h-12 border-solid border-b-[1px] border-neutral-500">
            <p className='text-blue-500 font-semibold text-sm'>Select Photo</p>
          </button>
        }
        
        <button className="w-full h-12 border-solid border-b-[1px] border-neutral-500">
          <p className='text-sm'>Manage syc settings</p>
        </button>
        <button className="w-full h-12 border-solid border-b-[1px] border-neutral-500">
          <p className='text-red-500 text-sm font-semibold'>Remove current photo</p>
        </button>
        <button onClick={handleCancel} className="w-full h-12 text-sm">
          Cancel
        </button>
      </section>
    </div>
  )
}

export default ProfilePictureModal
