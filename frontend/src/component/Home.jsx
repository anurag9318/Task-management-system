import { yupResolver } from '@hookform/resolvers/yup'
import axios from 'axios'
import React, { useContext } from 'react'
import { useForm } from 'react-hook-form'
import Swal from 'sweetalert2'
import * as yup from 'yup'
import Login from './login'

import { AppContext } from '../context/context'


const Home = () => {
    // destructuring of state from useContext ---
    const { show, setshow } = useContext(AppContext)

    // toggler button for signup and login form => hide & show ----
    const showHideToggle = () => {
        setshow(!show)
    }

    // register form Schema --
    const signUpSchema = yup.object().shape({
        name: yup.string().required().min(2).trim(),
        email: yup.string().required().email().trim(),
        password: yup.string().required().trim().min(6).max(10),
        conpassword: yup.string().required().trim().oneOf([yup.ref('password'), "Password should be same"])
    })

    const { handleSubmit, register, reset, formState: { errors } } = useForm({
        resolver: yupResolver(signUpSchema)
    })

    // function for submitting data using post method to the backend and database
    const handleRegister = async (data) => {

        try {
            const res = await axios.post("http://localhost:8800/api/register", data)
            console.log(res)
            Swal.fire({
                title: res.statusText,
                text: res.data.message,
                icon: "success"
            }) 
            reset()
        } catch (error) {
            Swal.fire({
                title: error.code,
                text: error.response.data.message,
                icon: "error"
            })
        }
    }


    return (
        <>
            <div className="container-fluid hero p-5">
                <h1 className='text-md-center text-light mb-5'>To-do logBook</h1>
                <div className='col-8 col-md-3 ms-5  rounded shadow p-3 text-light signup'>
                    {
                        show &&
                        // register form div --- Start
                        <div>

                            <h2 className='text-light text-center'> Create account</h2>
                            <form onSubmit={handleSubmit(handleRegister)}>
                                <label>Name</label>
                                <input type='text'{...register('name')} className='form-control mb-3' placeholder='Enter your name' />
                                {errors?.name && <p className='text-danger'>{errors?.name?.message}</p>}
                                <label>email</label>
                                <input type='text' {...register('email')} className='form-control mb-3' placeholder='Enter your email' />
                                {errors?.email && <p className='text-danger'>{errors?.email?.message}</p>}
                                <label>password</label>
                                <input type='password' {...register('password')} className='form-control mb-3' placeholder='Enter your password' />
                                {errors?.password && <p className='text-danger'>{errors?.password?.message}</p>}
                                <label>confirm password</label>
                                <input type='password'{...register('conpassword')} className='form-control mb-3' placeholder='Re-Enter your password' />
                                {errors?.conpassword && <p className='text-danger'>{errors?.conpassword?.message}</p>}
                                <button type='submit' value="Register" className='form-control btn btn-primary text-light'>Register</button>
                                <p className='text-center   pt-2 pb-0 mb-0'>
                                    Already have an account? 
                                    <button className=' toggler' onClick={showHideToggle}>Login</button>
                                </p>
                            </form>
                        </div>
                        // end
                    }
                    {/* login form started => export from Login.jsx file */}

                    <Login></Login>


                </div>
            </div>
        </>
    )
}

export default Home
