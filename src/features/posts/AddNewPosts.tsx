import type React from "react";
import { useAppDispatch, useAppSelector } from "../../app/hooks"
import { selectCurrentUserId } from "../auth/AuthSlice";
import { selectAllUsers } from "../users/userSlice";
import { postAdd } from "./postSlice";



interface NewAddPost extends HTMLFormControlsCollection {
    title: HTMLInputElement,
    discription: HTMLTextAreaElement,
}

interface AddFormElements extends HTMLFormElement {
    readonly elements: NewAddPost
}


const AddNewPost = () => {
    const dispatch = useAppDispatch();
    const current_user = useAppSelector(selectCurrentUserId)
    const users = useAppSelector(selectAllUsers)


    const handleSubmit = (e: React.FormEvent<AddFormElements>) => {
        e.preventDefault()

        const {elements} = e.currentTarget

        const title = elements.title.value;
        const discription = elements.discription.value;
        const userId = users.find(user => user.login === current_user.user_login && user.password === current_user.user_password)

        dispatch(postAdd(title, discription, userId?.id!))

        e.currentTarget.reset()
    }

    return <section>
        <form onSubmit={handleSubmit}>
            <label htmlFor="title">Title:</label><input id="title" type="text" name='title'/>
            <label htmlFor="discription">Discription:</label><input id="discription" type="text" name='discription'/>
            <button type="submit">Add new Post</button>
        </form>
    </section>
}

export default AddNewPost