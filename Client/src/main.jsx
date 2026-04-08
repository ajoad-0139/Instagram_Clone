import { StrictMode } from 'react'
import { library } from '@fortawesome/fontawesome-svg-core';
import { fas } from '@fortawesome/free-solid-svg-icons';
import { far } from '@fortawesome/free-regular-svg-icons';
import { fab } from '@fortawesome/free-brands-svg-icons';
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import {BrowserRouter as Router, Route, Routes} from 'react-router-dom'
import {Provider} from 'react-redux'
import store from './Store/ConfigStore.js'
import { useDispatch } from 'react-redux'
import { setToken , setUser} from './Store/UserSlice.js'
import { downloadAllFollowing , downloadAllFollower, setWindowSize} from './Store/UtilsSlice.js'


library.add(fas, far, fab);

store.dispatch(setWindowSize(window.innerWidth));

const token = JSON.parse(localStorage.getItem('instagramUser'))
store.dispatch(setToken(token))
const user = JSON.parse(localStorage.getItem('currentUser'))
// console.log(user,"user in main")
if(user) {
    store.dispatch(setUser(user))
    console.log(user,"user in main")
    store.dispatch(downloadAllFollowing({currentToken:token}))
    store.dispatch(downloadAllFollower({currentToken:token}))
}

createRoot(document.getElementById('root')).render(
  // <StrictMode>
    <Provider store={store}>
      <Router>
        <Routes>
          <Route path='/*' element={<App/>}/>
        </Routes>
      </Router>
    </Provider>
  // </StrictMode>,
)
