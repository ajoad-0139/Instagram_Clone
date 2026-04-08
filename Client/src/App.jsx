import { Route, Routes } from "react-router-dom"
import ParentLayout from "./Components/Layouts/ParentLayout"
import Home from "./Pages/Home"
import Explore from "./Pages/Explore"
import Messages from "./Pages/Messages"
import Profile from "./Pages/Profile"
import Stories from './Pages/Stories'
import ProfilePost from "./Components/Profile/ProfilePost"
import ProfileReels from "./Components/Profile/ProfileReels"
import ProfileSaved from "./Components/Profile/ProfileSaved"
import ProfileTagged from "./Components/Profile/ProfileTagged"
import Signup from "./Pages/Signup"
import Login from "./Pages/Login"
import { token } from "./Store/UserSlice"
import { useSelector, useDispatch } from "react-redux"
import { useEffect } from "react"
import { setWindowSize } from "./Store/UtilsSlice"
import { windowSize } from "./Store/UtilsSlice"
import DefaultConversation from "./Components/Messages/DefaultConversation"
import Conversations from "./Components/Messages/Conversations"
import SinglePost from "./Components/Post/SinglePost"
import { user } from "./Store/UserSlice"



function App() {
  // console.log(useSelector(token), 'token')
  const currentWindowSize = useSelector(windowSize)
  const dispatch = useDispatch();
  const currentUser = useSelector(user);

  // localStorage.clear();
  useEffect(()=>{
    console.log(currentUser,'current user in app ')
  })
  return (
    <Routes>
      {/* {useSelector(token)||<Route path="/login" element={<Login/>}/>}   */}
      <Route path="/login" element={<Login/>}/>
      <Route path="/" element={useSelector(token)?<ParentLayout/>:<Signup/>}>
        <Route index element={<Home/>}/>
        <Route path="messages" element={<Messages/>}>
          <Route index element={<DefaultConversation/>}/>
          <Route path=":id" element={<Conversations/>}/>
        </Route>
        <Route path="explore" element={<Explore/>}/>
        <Route path="profile/:id" element={<Profile/>}>
          <Route index element={<ProfilePost/>}/>
          <Route path="reels" element={<ProfileReels/>}/>
          <Route path="saved" element={<ProfileSaved/>}/>
          <Route path="tagged" element={<ProfileTagged/>}/>
        </Route>
        <Route path="post/:id" element={<SinglePost/>}/>
        <Route path="stories/:id" element={<Stories/>}/>
      </Route>
    </Routes>
  )
}

export default App
