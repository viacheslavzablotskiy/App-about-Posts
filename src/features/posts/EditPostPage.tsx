import { useNavigate, useParams } from "react-router-dom"
import { useAppDispatch, useAppSelector } from "../../app/hooks";
import { postUpdate, postUpdateRequest, selectPost } from "./postSlice";
import type React from "react";




interface EditCurrentPost extends HTMLFormControlsCollection {
    title: HTMLInputElement,
    discription: HTMLTextAreaElement,
}


interface EditFormElements extends HTMLFormElement {
    readonly elements: EditCurrentPost
}


const EditPost = () => {
    const {postId} = useParams();
    const dispatch = useAppDispatch();
    const posts = useAppSelector(state => selectPost(state, postId!))
    const navigate = useNavigate();

    if (!posts) {
        return (
            <section>
                <h1>Post does exists</h1>
            </section>
        )
    } 


    const handeSubmit = (e: React.FormEvent<EditFormElements>) => {
        e.preventDefault()

        const {elements} = e.currentTarget

        const title = elements.title.value;
        const discription = elements.discription.value
        

        if (title && discription) {
            dispatch(postUpdateRequest({id: posts.id, title: title, discription: discription!}))
            // navigate(`/posts/${posts.id}`)
        }
    }


    return <section>
        <h1>Edit current post</h1>
        {!posts.allow_to_update && (
            <h1 style={{color:'red', marginBottom:'1rem'}}>{posts.text_message}</h1>
        ) }
        <form onSubmit={handeSubmit}>
            <label htmlFor="title">Title:</label><input id="title" type="text" 
            defaultValue={posts.title}
            name="title" required/>
            <label htmlFor="discription">Discription:</label><textarea id="discription" 
            name='discription' defaultValue={posts.discription} required/>
            <button type="submit">Save your changes</button>
        </form>
    </section>
}

export default EditPost