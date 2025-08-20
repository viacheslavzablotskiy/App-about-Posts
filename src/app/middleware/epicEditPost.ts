import { ajax } from 'rxjs/ajax';
import { ofType } from 'redux-observable';
import { catchError, delay, map, switchMap, tap, withLatestFrom } from 'rxjs/operators';
import type { Epic } from 'redux-observable';
import { postUpdate, postUpdateisAuthor, postUpdateRequest} from '../../features/posts/postSlice';
import type { RootAction } from '../../features/posts/postSlice';
import type { RootStateR } from '../redusers';
import { of } from 'rxjs';


export const EditPostEpic: Epic<RootAction, RootAction, RootStateR> = (action$, state$) => {
    return action$.pipe(
        ofType(postUpdateRequest.type),
        tap((a) => console.log('succes', a)),
        withLatestFrom(state$),
        switchMap(([action, state]) => {
            const {id, title, discription} = action.payload

            console.log(id, title, discription);
            
            
            
            const post_id = state.posts.find(post => post.id === id)
            
            const current_user = state.auth.user_login
            const current_user_login = state.users.find(user => user.login === current_user)
            
            const isAuthor = post_id?.user === current_user_login?.id;
            console.log(isAuthor);
            
            
            
            if (!isAuthor) {
                return of(postUpdateisAuthor({postId: id, isauthor:isAuthor, text_message: 'You are not author'}))
            }
            

            return of(postUpdate({id: id, title: title, discription: discription}))
        })
    )
}