import { useAppSelector } from "../../app/hooks"
import { selectAllUsers } from "../users/userSlice"


interface PostAuthorId {
    userId: string
}


const PostAuthor = ({userId}: PostAuthorId) => {
    const users = useAppSelector(selectAllUsers)

    const current_user = users.find(user => user.id === userId)

    return <span> by {current_user?.login}</span>
}


export default PostAuthor