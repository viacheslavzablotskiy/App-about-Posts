import React, { useState } from "react";
import { useAppDispatch, useAppSelector } from "../../app/hooks";
import { selectAllUsers, userAdd } from "../users/userSlice";
import { useNavigate } from "react-router-dom";


interface UserSignUp extends HTMLFormControlsCollection {
    login: HTMLInputElement,
    email: HTMLInputElement,
    password: HTMLInputElement
}

interface AddPostFormElements extends HTMLFormElement {
    readonly elements: UserSignUp
}


const SignUp = () => {
    const [error, setError] = useState<string | null>(null)
    const dispatch = useAppDispatch();
    const users = useAppSelector(selectAllUsers)
    const navigate = useNavigate()


    const handleSubmit = (e: React.FormEvent<AddPostFormElements>) => {
        e.preventDefault();

        const {elements} = e.currentTarget
        const login = elements.login.value
        const email = elements.email.value
        const password = elements.password.value

        const existingUser = users.find(user => user.login === login ||  user.email === email)

        if (existingUser) {
            setError('user with this login or email already exists, use another login or email')
        } else {
            dispatch(userAdd(login, email, password))
            navigate('/')
        }
        
    }

    const handleBack = () => {
        navigate('/')
    }

    return <section>
        <h1>Registration</h1>
        {error && (
            <p style={{color: 'red', marginBottom:'1rem'}}>
                {error}
            </p>
        )}
        <form onSubmit={handleSubmit}>
            <label htmlFor="userLogin">Login:</label><input id="userLogin" type="text" name='login'/>
            <label htmlFor="userEmail">Email:</label><input id="userEmail" type="text" name='email'/>
            <label htmlFor="userPassword">Password</label><input id="userPassword" type="text" name='password'/>
            <button type="submit">Sign Up</button> {' '} <button onClick={handleBack}>Back to Login Page</button>
        </form>
    </section>

}

export default SignUp