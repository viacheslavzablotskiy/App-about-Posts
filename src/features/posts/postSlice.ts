import { createAction, createSlice, nanoid } from "@reduxjs/toolkit"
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
    user: string,
    reactions: Reaction,
    allow_to_update: boolean,
    text_message: string,
}

export type PickUpdate = Pick<Post, 'title' | 'discription' | 'id'>
type DeleteThisPost = Pick<Post, 'id'>

const initialReaction: Reaction = {
    like: 0,
    dislike: 0,
    repost: 0,
}

export type ReactionName = keyof Reaction

const initialState: Post[] = [
    {id: '1', title: 'Footbal', discription: 'My fovarite Club is Real Madrid', user: '1', reactions: initialReaction, allow_to_update: true, text_message: ''},
    {id: '2', title: 'Hookey', discription: 'My  fovarity player Ovechkin', user: '2', reactions: initialReaction, allow_to_update: true, text_message: ''},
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
                        reactions: initialReaction, allow_to_update: true,
                        text_message: ''
                    }
                }
            }
        },
        postUpdate(state, action: PayloadAction<PickUpdate>) {
            const {id, title, discription} = action.payload;
            
            const existingPost = state.find(post => post.id === id) 
            console.log(existingPost);
            
            if (existingPost && existingPost.allow_to_update) {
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
        },
        postUpdateisAuthor(state, action: PayloadAction<{postId: string, isauthor: boolean, text_message: string}>) {
            const {postId, isauthor, text_message} = action.payload
            console.log(text_message);
            
            const current_post = state.find(post => post.id === postId);
            if (current_post) {
                current_post.allow_to_update = isauthor,
                current_post.text_message = text_message
            }
        },
        postUpdateRequest(state, action: PayloadAction<PickUpdate>) {

        }
    }
})

export default PostSlice.reducer

export const { postAdd, postUpdate, postDelete, postReactionAdd, postReactionRemove, postUpdateisAuthor,
    postUpdateRequest
} = PostSlice.actions


export type RootAction = ReturnType<typeof PostSlice.actions[keyof typeof PostSlice.actions]>

export const selectAllPosts = (state: RootState) => state.posts

export const selectPost = (state: RootState, postId: string) => state.posts.find(post => post.id === postId)

