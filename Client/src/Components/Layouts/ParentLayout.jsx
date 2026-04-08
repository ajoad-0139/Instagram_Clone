import React from 'react'
import {Outlet} from 'react-router-dom'
import Navbar from '../Navbar/Navbar'
import { useParams } from 'react-router-dom'
import CreatePost from '../Modals/CreatePost'
import SearchProfile from '../Search/SearchProfile'
import { useSelector } from 'react-redux'
import { isShowAboutPostModal, isShowPublicPostModal } from '../../Store/UtilsSlice'
import SinglePostAbout from '../Modals/SinglePostAbout'
import Notification from '../Notification/Notification'
import PublicPostAbout from '../Modals/PublicPostAbout'

const ParentLayout = () => {

      const currentIsShowAboutPostModal = useSelector(isShowAboutPostModal)
      const currentIsShowPublicPostModal = useSelector(isShowPublicPostModal)

      // const param =useParams();
      // const isShowNav = Object.entries(param)[0][1]==='stories'?false:true
      // const layoutClass = `min-h-screen w-screen bg-black`
  return (
    <main className='min-h-screen w-screen bg-black'>
      <Navbar/>
      <SearchProfile/>
      <Notification/>
      <CreatePost/>
      {
        currentIsShowAboutPostModal?<SinglePostAbout/>:null
      }
      {
        currentIsShowPublicPostModal?<PublicPostAbout/>:null
      }
      <div className='h-screen w-screen overflow-scroll scrollbar-hidden '>
        <Outlet/>
      </div>

    </main>
  )
}

export default ParentLayout
