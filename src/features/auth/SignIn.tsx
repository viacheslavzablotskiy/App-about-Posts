import type React from "react"
import { useAppDispatch, useAppSelector } from "../../app/hooks"
import { selectAllUsers } from "../users/userSlice"
import { loginUser} from "./AuthSlice"
import { useNavigate } from "react-router-dom"
import { useState } from "react"


interface SignInUser extends HTMLFormControlsCollection {
    login: HTMLInputElement,
    email: HTMLInputElement,
    password: HTMLInputElement,
}

interface AddPostFormElements extends HTMLFormElement {
    readonly elements: SignInUser
}

const SignIn = () => {
    const [error, setError] = useState<string | null>(null)
    const dispatch = useAppDispatch()
    const users = useAppSelector(selectAllUsers)
    const navigate = useNavigate()


    const handleSubmit = (e: React.FormEvent<AddPostFormElements>) => {
        e.preventDefault()

        const {elements} = e.currentTarget;
        const login = elements.login.value;
        const email = elements.email.value;
        const password = elements.password.value;

        const existinsUser = users.find(user => user.login === login && user.password === password && user.email === email)

        if (existinsUser) {
            dispatch(loginUser({user_login: login, user_password: password}))
            navigate('/posts')
        } else {
            setError('user by your input does not exists')
        }
    }

    const handleSignUp = () => {
        navigate('/signup')
    }


    return <section>
        <h2>Welcome to Our site!!!</h2>
        <h3>Please signin or sign up</h3>
        {error && (
            <p style={{color:'red', marginBottom:'1rem'}}>
                {error}
            </p>
        )}
        <form onSubmit={handleSubmit}>
            <label htmlFor="user_login">Login:</label>
            <input id="user_login" type="text" name='login'/>
            <label htmlFor="user_email">Email:</label><input id="user_email" type="text" name='email'/>
            <label htmlFor="user_password">Password:</label><input id="user_password" type="text" name='password'/>
            <button type="submit">Sign In</button> {' '} <button type="button" onClick={handleSignUp}>Sign Up</button>
        </form>
    </section>
}

export default SignIn