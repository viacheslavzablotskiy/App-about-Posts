import { createSlice, nanoid } from "@reduxjs/toolkit"
import type { PayloadAction } from "@reduxjs/toolkit"
import type { RootState } from "../../app/store"

interface CurrentUser {
    id: string,
    login: string,
    email: string,
    password: string
}

export interface WholeUser extends CurrentUser {
    city?: string,
    discription?: string,
    age?: number,
    hobby?: string
}

type EditUser = Pick<WholeUser, 'id' | 'discription' | 'city' | 'hobby' | 'age'>

export let initialState: WholeUser[] = [
    {id: '1', login: 'zlava', email: 'zlava.mag',  password: '1111', city: '', discription: '', age: 0, hobby:''},
    {id: '2', login: 'vlad', email: 'vlad.mag',  password: '1111', city: '', discription: '', age: 0, hobby:''},
    {id: '3', login: 'oleg', email: 'oleg.mag',  password: '1111', city: '', discription: '', age: 0, hobby:''},
]


const CurrentUser = createSlice({
    name: 'users',
    initialState,
    reducers: {
        userAdd: {
            reducer(state, action: PayloadAction<WholeUser>) {
                state.push(action.payload)
            },
            prepare(login: string, email: string, password: string) {
                return {
                    payload: {
                        id: nanoid(), login, email, password, discription: '', age: 0, city: '', hobby: ''
                    }
                }
            }
        },
        userEdit(state, aciton: PayloadAction<EditUser>) {
            const {id, discription, city, age, hobby} = aciton.payload;
            const existingUser = state.find(user => user.id === id);
            if (existingUser) {
                existingUser.age = age,
                existingUser.discription = discription,
                existingUser.city = city,
                existingUser.hobby = hobby
            }
        },
    }
})


export default CurrentUser.reducer

export const { userAdd, userEdit } = CurrentUser.actions

export const selectAllUsers = (state: RootState) => state.users

export const selectUser = (state: RootState, user_id: string) => state.users.find(user => user.id === user_id)

