import { combineReducers } from "@reduxjs/toolkit";
import AuthReduser from '../features/auth/AuthSlice'
import PostReduser from '../features/posts/postSlice'
import UserReduser from '../features/users/userSlice'


export const rootReduser = combineReducers({
    auth: AuthReduser,
    posts: PostReduser,
    users: UserReduser
})


export type RootStateR = ReturnType<typeof rootReduser>
export default rootReduser