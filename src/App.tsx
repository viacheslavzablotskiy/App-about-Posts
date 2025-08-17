import './App.css'
import { BrowserRouter as Router, Route, Routes, Navigate } from 'react-router-dom'
import Navbar from './components/Navbar'
import SignIn from './features/auth/SignIn'
import SignUp from './features/auth/SignUp'
import { useAppSelector } from './app/hooks'
import { selectCurrentUserId } from './features/auth/AuthSlice'
import PostMainPage from './features/posts/PostsMainPage'
import SinglePost from './features/posts/SinglePost'
import EditPost from './features/posts/EditPostPage'
import { ProfilePage } from './features/users/ProfilePage'
import EditProfile from './features/users/EditProfilePage'

const ProtectedRoute = ({children} : {children: React.ReactNode}) => {
      const user = useAppSelector(selectCurrentUserId)

      if (!user.user_login) {
        return <Navigate to='/' replace/>
      } else {
        return children
      }
}


function App() {
  return <Router>
    <Navbar/>
    <div className='App'>
      <Routes>
        <Route path='/' element = {<SignIn/>}/>
        <Route path='/signup' element = {<SignUp/>}/>
        <Route path='/*' element = {
          <ProtectedRoute>
            <Routes>
            <Route path='/posts' element = {<PostMainPage/>}/>
            <Route path='/posts/:postId' element= {<SinglePost/>}/>
            <Route path='/editPost/:postId' element = {<EditPost/>}/>
            <Route path='/users/:userId' element = {<ProfilePage/>}></Route>
            <Route path='/editProfile/:userId' element = {<EditProfile/>}></Route>
            </Routes>
          </ProtectedRoute>
        }/>
      </Routes>
    </div>
  </Router>
}

export default App
