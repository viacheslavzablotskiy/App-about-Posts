import { useNavigate, useParams } from "react-router-dom"
import { useAppSelector } from "../../app/hooks"




export const ProfilePage = () => {
    const {userId} = useParams()
    console.log(userId);
    
    const current_user = useAppSelector(state => state.users.find(user => user.login === userId))
    
    
    const navigate = useNavigate()

    const handleClick = () => {
        navigate(`/editProfile/${current_user?.id}`)
    }


    return (
        <section>
            <h2>Profile of the {current_user?.login}</h2>
            <h3>Age: {current_user?.age}</h3>
            <h3>City: {current_user?.city}</h3>
            <h3>Hobby: {current_user?.hobby}</h3>
            <h3>Description: {current_user?.discription}</h3>
            <br />
            <button type="button" onClick={handleClick}>Edit</button>
        </section>
    )
}