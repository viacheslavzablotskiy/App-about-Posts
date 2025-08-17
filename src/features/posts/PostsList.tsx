import { Link } from "react-router-dom";
import { useAppSelector } from "../../app/hooks"
import { selectAllPosts } from "./postSlice"

import { ReactionButton } from "./ReactionButton";
import PostAuthor from "./PostAuthor";




const PostList = () => {
    const posts = useAppSelector(selectAllPosts);

    const rendered_Posts = posts.map(post => (
        <article className="post-excerpt" key={post.id}>
            <h3><Link to={`/posts/${post.id}`}>{post.title}</Link></h3>
            <div>
                <PostAuthor userId = {post.user}/>
            </div>
            <p className="post-content">{post.discription?.substring(0, 100)}</p>
            <ReactionButton post={post}/>
        </article>
    ))

    return (
        <section className="posts-list">
            <h2>Posts</h2>
            {rendered_Posts}
        </section>
    )
}

export default PostList