import { yupResolver } from '@hookform/resolvers/yup'
import React from 'react'
import { useContext } from 'react'
import { useForm } from 'react-hook-form'
import * as yup from 'yup'
import { AppContext } from '../context/context'
import Swal from 'sweetalert2'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'
import Dashboard from './CreateTodo'


const Login = () => {
    const nav = useNavigate()
    const { show, setshow } = useContext(AppContext)
    const showHideToggle = () => {
        setshow(!show)
    }
    const loginSchema = yup.object().shape({
        email: yup.string().required().email().trim(),
        password: yup.string().required().trim(),
        conpassword: yup.string().required().trim().oneOf([yup.ref("password")], "password must be same")
    })
    const { handleSubmit, register, formState: { errors } } = useForm({
        resolver: yupResolver(loginSchema)
    })
    const handleLogin = async (data) => {
        try {
            const res = await axios.post("http://localhost:8800/api/login", data)
        
        
            if(res.data.success) {
                Swal.fire({
                    title: `welcome, ${res.data.user.name}`,
                    text: res.data.message,
                    icon: "success"
                })
                localStorage.setItem("token", JSON.stringify(res?.data?.token))
                localStorage.setItem("Username", JSON.stringify(res?.data?.user.name))
                nav("/createTodo")
                
            }else {
                Swal.fire({
                    title: "Login failed.",
                    text: " Invalid login details",
                    icon: "error",
                    background:"skyblue"

                })
            }


        } catch (error) {
            Swal.fire({
                title: "server error",
                text: "Internal Server Erro",
                icon: "error"
            })
        }
        
    }
    return (
        <>
            {
                !show && <div>

                    <h2 className='text-light text-center'> Login account</h2>
                    <form onSubmit={handleSubmit(handleLogin)}>

                        <label>email</label>
                        <input type='text' {...register('email')} className='form-control mb-3' placeholder='Enter your email' />
                        {errors?.email && <p className='text-danger'>{errors?.email?.message}</p>}
                        <label>password</label>
                        <input type='password' {...register('password')} className='form-control mb-3' placeholder='Enter your password' />
                        {errors?.password && <p className='text-danger'>{errors?.password?.message}</p>}
                        <label>confirm password</label>
                        <input type='password'{...register('conpassword')} className='form-control mb-3' placeholder='Re-Enter your password' />
                        {errors?.conpassword && <p className='text-danger'>{errors?.conpassword?.message}</p>}
                        <button type='submit' value="Register" className='form-control btn btn-primary text-light'>Login</button>
                        <p className='text-center  pt-2 pb-0 mb-0'>
                           don't have an account? <button onClick={showHideToggle} className='toggler'>Signup</button>
                        </p>
                    </form>
                </div>
            }
        </>
    )
}

export default Login
 