import { configureStore } from "@reduxjs/toolkit";
import AuthReduser from '../features/auth/AuthSlice';
import UserReduser from '../features/users/userSlice';
import PostReduser from '../features/posts/postSlice';
import { createEpicMiddleware, type EpicMiddleware } from "redux-observable";
import { epicRoot } from "./epics";
import {type RootStateR } from "./redusers";
import { type RootAction } from "../features/posts/postSlice";


const epicMiddleware: EpicMiddleware<RootAction, RootAction, RootStateR> = createEpicMiddleware<RootAction, RootAction, RootStateR>();

export const store = configureStore({
    reducer: {
        auth: AuthReduser,
        users: UserReduser,
        posts: PostReduser,
    },
    middleware: (getDefaultMiddleware) => getDefaultMiddleware().concat(epicMiddleware) 
    },)

epicMiddleware.run(epicRoot)

export type Appstore = typeof store;
export type AppDispatch = typeof store.dispatch;
export type RootState = ReturnType<typeof store.getState>