import { createSlice, nanoid } from "@reduxjs/toolkit"
import type  { PayloadAction } from "@reduxjs/toolkit"
import type { RootState } from "../../app/store"

interface Reaction {
    like: number,
    dislike: number,
    repost: number,
}

export interface Post {
    id: string,
    title: string,
    discription?: string,
    user: string
    reactions: Reaction
}

type PickUpdate = Pick<Post, 'title' | 'discription' | 'id'>
type DeleteThisPost = Pick<Post, 'id'>

const initialReaction: Reaction = {
    like: 0,
    dislike: 0,
    repost: 0,
}

export type ReactionName = keyof Reaction

const initialState: Post[] = [
    {id: '1', title: 'Footbal', discription: 'My fovarite Club is Real Madrid', user: '1', reactions: initialReaction},
    {id: '2', title: 'Hookey', discription: 'My  fovarity player Ovechkin', user: '2', reactions: initialReaction},
]


const PostSlice = createSlice({
    name: 'posts',
    initialState,
    reducers: {
        postAdd: {
            reducer(state, action: PayloadAction<Post>) {
                state.push(action.payload)
            },
            prepare(title: string, discription: string, userId: string) {
                return {
                    payload: {
                        id: nanoid(), title, discription, user: userId,
                        reactions: initialReaction
                    }
                }
            }
        },
        postUpdate(state, action: PayloadAction<PickUpdate>) {
            const {id, title, discription} = action.payload;
            const existingPost = state.find(post => post.id === id) 
            if (existingPost) {
                existingPost.title = title,
                existingPost.discription = discription
            }
        },
        postDelete(state, action: PayloadAction<DeleteThisPost>) {
            const {id} = action.payload;
            const index_of_nedding_post = state.findIndex(post => post.id === id)
            if (index_of_nedding_post) {
                state.splice(index_of_nedding_post, 1)
            }
        },
        postReactionAdd(state, action: PayloadAction<{postId: string, reaciton: ReactionName}>) {
            const {postId, reaciton} = action.payload;
            const needing_post = state.find(post => post.id === postId);
            if (needing_post) {
                needing_post.reactions[reaciton]++
            }
        },
        postReactionRemove(state, action: PayloadAction<{postId: string, reaciton: ReactionName}>) {
            const {postId, reaciton} = action.payload;
            const needing_post = state.find(post => post.id === postId);
            if (needing_post) {
                needing_post.reactions[reaciton]--
            }
        }
    }
})

export default PostSlice.reducer

export const { postAdd, postUpdate, postDelete, postReactionAdd, postReactionRemove } = PostSlice.actions


export const selectAllPosts = (state: RootState) => state.posts

export const selectPost = (state: RootState, postId: string) => state.posts.find(post => post.id === postId)

