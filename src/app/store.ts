import { configureStore } from "@reduxjs/toolkit";
import AuthReduser from '../features/auth/AuthSlice';
import UserReduser from '../features/users/userSlice';
import PostReduser from '../features/posts/postSlice';



export const store = configureStore({
    reducer: {
        auth: AuthReduser,
        users: UserReduser,
        posts: PostReduser,
    }
})

export type Appstore = typeof store;
export type AppDispatch = typeof store.dispatch;
export type RootState = ReturnType<typeof store.getState>