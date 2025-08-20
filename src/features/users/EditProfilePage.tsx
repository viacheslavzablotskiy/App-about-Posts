import { useNavigate, useParams } from "react-router-dom"
import { useAppSelector } from "../../app/hooks";
import { userEdit } from "./userSlice";
import { useDispatch } from "react-redux";
import type React from "react";



interface EditProfile extends HTMLFormControlsCollection {
    age: HTMLInputElement,
    city: HTMLInputElement,
    discription: HTMLTextAreaElement,
    hobby: HTMLInputElement
}

interface EditProfilePage extends HTMLFormElement {
    readonly elements: EditProfile
}


const EditProfile = () => {
    const {userId} = useParams();
    
    const current_user = useAppSelector(state => state.users.find(user => user.id === userId))
    
    const dispatch = useDispatch();
    const navigate = useNavigate()


    const handleSubmit = (e: React.FormEvent<EditProfilePage>) => {
        e.preventDefault();

        const {elements} = e.currentTarget

        const age = Number(elements.age.value);
        const city = elements.city.value;
        const discription = elements.discription.value;
        const hobby = elements.hobby.value

        dispatch(userEdit({id: current_user?.id!, age: age, city: city, discription: discription, hobby: hobby}))

        navigate(`/users/${current_user?.login}`)
    }


    return (
        <section>
            <h1>Edit your Profile</h1>
            <form onSubmit={handleSubmit}>
                <label htmlFor="age">Age:</label><input id="age" name="age" type="text" />
                <label htmlFor="city">City:</label><input id="city" name="city" type="text" />
                <label htmlFor="discription">Discription:</label><textarea name="discription" id="discription"></textarea>
                <label htmlFor="hobby">Hobby:</label><input id="hobby" name='hobby' type="text" />
                <button type="submit">Save your changes</button>
            </form>
        </section>
    )


}

export default EditProfile