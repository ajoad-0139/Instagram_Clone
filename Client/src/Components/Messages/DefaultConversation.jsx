import React from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { useDispatch} from 'react-redux'
import { setIsShowFindPersonModal } from '../../Store/UtilsSlice'


const DefaultConversation = () => {
  const dispatch = useDispatch()
  return (
    <div className='w-full h-full flex flex-col justify-center items-center gap-2'>
      <div className="w-[110px] h-[110px] rounded-full border-[3px] border-white flex justify-center items-center">
        <FontAwesomeIcon className='text-4xl' icon="fa-brands fa-facebook-messenger" />
      </div>
      <p className='text-xl font-semibold text-white'>Your messages</p>
      <p className='text-[14px] text-neutral-400'>Send private photos and messages to a friend or group.</p>
     <button onClick={()=>(dispatch(setIsShowFindPersonModal(true)))} className='w-[120px] text-[14px] text-semibold h-7 rounded-md bg-blue-500 text-white hover:bg-blue-400'>Send message</button>
    </div>
  )
}

export default DefaultConversation
