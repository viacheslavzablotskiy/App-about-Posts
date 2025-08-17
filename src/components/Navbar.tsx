import type React from "react"
import { useAppDispatch, useAppSelector } from "../app/hooks"
import { logoutUser, selectCurrentUserId } from "../features/auth/AuthSlice"
import { Link} from "react-router-dom"

const Navbar = () => {
    const dispatch = useAppDispatch()
    const current_user = useAppSelector(selectCurrentUserId)

    const isLogIn = !!current_user.user_login;

    let navContent: React.ReactNode = null;

    if (isLogIn) {
        const onLogoutButton = () => {
            dispatch(logoutUser())
        }

        navContent = (
            <div className="navContent">
                <div className="navLinks">
                    <Link to='/posts'>Posts</Link>
                    <Link to={`/users/${current_user.user_login}`}>Profile</Link>
                </div>
                <div className="userDetails">
                    <button className="button small" onClick={onLogoutButton}>Logout</button>
                </div>
            </div>
        )
        
    } 



    return <nav>
        <section>
            <h1>Welcome to my site:  {(current_user.user_login)?.toUpperCase()}</h1>
            {navContent}
        </section>
    </nav>
}

export default Navbar