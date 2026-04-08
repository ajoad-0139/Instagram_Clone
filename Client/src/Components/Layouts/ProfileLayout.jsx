import React from 'react'
import {Outlet} from 'react-router-dom'
import UpperProfileSegment from '../Profile/UpperProfileSegment'
import ProfilePictureModal from '../Modals/ProfilePicture'

const ProfileLayout = () => {
  return (
    <div className='w-full h-full flex flex-col justify-start items-center'>
      <ProfilePictureModal/>
      <UpperProfileSegment/>
      <Outlet/>
    </div>
  )
}

export default ProfileLayout
