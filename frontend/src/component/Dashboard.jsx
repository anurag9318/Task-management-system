import React, { useContext, useState } from 'react'
import { Link } from 'react-router-dom'
import { GiHamburgerMenu } from "react-icons/gi";
import { MdDashboard } from "react-icons/md";
import { MdCreateNewFolder } from "react-icons/md";
import { FiTarget } from "react-icons/fi";
import { IoIosCreate } from "react-icons/io";
import { AppContext } from '../context/context';
import { SiGoogletasks } from "react-icons/si";


const Dashboard = ({ children }) => {
    const{open, setOpen}= useContext(AppContext) 
    const toggler = () => {
        setOpen(!open)
    }
    return (
        <>
            <div className=' row'>
                <div className={`${!open ? "col-1 col-sm-2" : "col-1 col-sm-1"}  min-vh-100 bg-secondary p-4 pt-2 animate `} >
                    <h2 className='text-light'>{open ? <MdDashboard /> : <span> <MdDashboard /> Dashboard </span>} </h2>
                    <hr></hr>
                    <Link to="/createTodo" className={`${open?'text-center':"text-left"} nav-link text-light mb-2  fs-4 icons`} >
                        {open ? <MdCreateNewFolder title='Create' /> : <span> <MdCreateNewFolder /> Create Task </span>}  </Link>
                    <Link to="/getTodo" className={`${open?'text-center':"text-left"} nav-link text-light mb-2 fs-4 icons`} >
                        {open ? <FiTarget title="Get" /> : <span> <FiTarget /> Get Task </span>}
                    </Link>
                    <Link to="/updateTodo" className={`${open?'text-center':"text-left"}  nav-link text-light mb-2 fs-4 icons`} >
                        {open ? <IoIosCreate  title="update"/> : <span> <IoIosCreate /> Update Task </span>}
                    </Link>
                    <Link to="/completedTodo" className={`${open?'text-center':"text-left"}  nav-link text-light mb-2 fs-4 icons`} >
                        {open ? <SiGoogletasks title='completed'/> : <span> <SiGoogletasks /> Completed Task </span>}
                    </Link>
                </div>

                <div className={` ${!open ? "col-10 col-sm-10" : "col-sm-11"} p-0 pt-2 animate `}>
                    <h3 className='ps-3 '> <GiHamburgerMenu className='me-5' onClick={toggler} /> </h3>
                    <hr className='mb-0 mt-0 text-dark'></hr>
                    <div>
                        {children}
                    </div>


                </div>

            </div>
        </>
    )
}

export default Dashboard
