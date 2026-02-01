import React from 'react'
import LoginModal from './LoginModal'
import { useContext } from 'react'
import { AppContext } from '../context/context.jsx'
import { useState } from 'react'
import { useEffect } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'





const Nav = () => {

    const { setshow } = useContext(AppContext)
    const location = useLocation()
    const [token, setToken] = useState()
    const [username, setusername] = useState()
    
    useEffect(() => {
        const Token = JSON.parse(localStorage.getItem("token"))
        const username = JSON.parse(localStorage.getItem("Username"))
        setusername(username)
        setToken(Token)

    }, [location.pathname])

    const nav = useNavigate()
     const logout = () => {
        // localStorage.removeItem("token")
        // localStorage.removeItem("username")
        localStorage.clear()
        nav('/')
      }

   
    const showLoginToggle = () => {
        setshow(false)
    }
    const showSignUpToggle = () => {
        setshow(true)
    }
    return (
        <>
            <nav className="navbar navbar-expand-lg bg-body-tertiary">
                <div className="container-fluid ps-4 pe-4">
                    <a className="navbar-brand" href="#">
                        To-do
                    </a>
                    <button
                        className="navbar-toggler"
                        type="button"
                        data-bs-toggle="collapse"
                        data-bs-target="#navbarSupportedContent"
                        aria-controls="navbarSupportedContent"
                        aria-expanded="false"
                        aria-label="Toggle navigation"
                    >
                        <span className="navbar-toggler-icon" />
                    </button>
                    <div className="collapse navbar-collapse" id="navbarSupportedContent">
                        {
                            token ? <> <ul className="navbar-nav me-auto mb-2 mb-lg-0">
                                <li className="nav-item">
                                    <Link className="nav-link active" aria-current="page" to="/createTodo">
                                        Create Todo
                                    </Link>
                                </li>
                                <li className="nav-item">
                                    <Link className="nav-link" to="/getTodo">
                                        Get Todo
                                    </Link>
                                </li>
                            </ul>
                            <form className="d-flex ms-auto">
                                    <h3 className='me-4'>{username}</h3>
                                    <button className='btn btn-primary me-2'  type="button" onClick={logout}>LogOut</button>
                                    
                                </form></> : <>
                                <ul className="navbar-nav me-auto mb-2 mb-lg-0">
                                    <li className="nav-item">
                                        <a className="nav-link active" aria-current="page" href="#">
                                            login
                                        </a>
                                    </li>
                                    <li className="nav-item">
                                        <a className="nav-link" href="#">
                                            register
                                        </a>
                                    </li>
                                </ul>
                                <form className="d-flex ms-auto">

                                    <button className='btn btn-primary me-2' onClick={showLoginToggle} type="button" >Login</button>
                                    <button className='btn btn-primary' onClick={showSignUpToggle} type="button">SignUp</button>
                                </form>
                            </>
                        }



                    </div>
                </div>
            </nav>
            {/* Modal */}
            <LoginModal />
        </>
    )
}

export default Nav
