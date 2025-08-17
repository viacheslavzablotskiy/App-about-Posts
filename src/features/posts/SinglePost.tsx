import { Link, useParams } from "react-router-dom"
import { useAppSelector } from "../../app/hooks"
import PostAuthor from "./PostAuthor"
import { ReactionButton } from "./ReactionButton"
import { selectCurrentUserId } from "../auth/AuthSlice"


const SinglePost = () => {
    const {postId} = useParams()
    const post = useAppSelector(state => state.posts.find(post => post.id === postId))
    const users = useAppSelector(state => state.users.find(user => user.id === post?.user))
    const current_user = useAppSelector(selectCurrentUserId)


    if (!post) {
        return <section>
            <h1>Post does exists</h1>
        </section>
    }

    let canEdit = current_user.user_login === users?.login;

    return (
        <section>
            <article className="post">
                <h2>{post.title}</h2>
            </article>
            <div>
                <PostAuthor userId={post.user}/>
            </div>
            <ReactionButton post={post}/>
            {canEdit &&  (<Link to={`/editPost/${post.id}`}>
            Edit</Link>)}
        </section>
    )
}

export default SinglePost