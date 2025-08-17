import { useAppDispatch } from "../../app/hooks"
import  { postReactionAdd, type ReactionName } from "./postSlice"
import type { Post } from "./postSlice"
import { postReactionRemove } from "./postSlice"

const reactionEmoji: Record<ReactionName, string> = {
  like: '❤️',
  repost: '🚀',
  dislike: '👀'
}

interface ReactionButtonProps {
    post: Post
}


export const ReactionButton = ({post}: ReactionButtonProps) => {
    const dispatch = useAppDispatch();


    const handleToggle = (reaction: ReactionName) => {
        const hasReacted = post.reactions[reaction] > 0;

        if (hasReacted) {
            dispatch(postReactionRemove({postId: post.id, reaciton: reaction}))
        } else {
            dispatch(postReactionAdd({postId: post.id, reaciton: reaction}))
        }
    }

    const reactionsButton = Object.entries(reactionEmoji).map(
        ([stringName, emoji]) => {
            const reaction = stringName as ReactionName
            return (
                <button key={reaction}
                type="button"
                className="muted-button reaction-button"
                onClick={() => handleToggle(reaction)}>
                    {emoji} {post.reactions[reaction]}
                </button>
            )
        }
    )


    return <>
    {reactionsButton}
    </>
}