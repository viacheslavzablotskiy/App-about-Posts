import { createSlice } from "@reduxjs/toolkit"
import type { PayloadAction } from "@reduxjs/toolkit"
import type { RootState } from "../../app/store"

export interface CurrentUserLogin {
    user_login: string | null
    user_password: string | null
}

const initialState: CurrentUserLogin = {
    user_login: null,
    user_password: null
}


const AuthSlice = createSlice({
    name: 'auth',
    initialState,
    reducers: {
        loginUser(state, action: PayloadAction<CurrentUserLogin>) {
            state.user_login = action.payload.user_login;
            state.user_password = action.payload.user_password;
        },
        logoutUser(state) {
            state.user_login = null;
            state.user_password = null;
        }
    }
})


export default AuthSlice.reducer

export const { loginUser, logoutUser } = AuthSlice.actions

export const selectCurrentUserId = (state: RootState) => state.auth


