import { yupResolver } from '@hookform/resolvers/yup'
import axios from 'axios'
import React, { useContext, useEffect, useState } from 'react'
import { useForm } from 'react-hook-form'
import Swal from 'sweetalert2'
import * as yup from 'yup'

import { useLocation } from 'react-router-dom'


const CreateTodo = () => {

  const location= useLocation()
   
   const [username, setname]= useState()
   
   useEffect(()=>{
      const Uname= JSON.parse(localStorage.getItem("Username"))
      setname(Uname)
   },[location.pathname])
   
  const token = JSON.parse(localStorage.getItem("token"))
  // register form Schema --
  const createTaskSchema = yup.object().shape({
    name: yup.string().required().min(2).trim(),
    status: yup.string().required().trim(), 
    priority: yup.string().required().trim(),
    description: yup.string().required().trim()
  })

  const { handleSubmit, register, reset, formState: { errors } } = useForm({
    resolver: yupResolver(createTaskSchema)
  })

  // function for submitting data using post method to the backend and database
  const handleRegister = async (data) => {

    try {
      const res = await axios.post(`http://localhost:8800/api/create-todo/:${username}`, data, { headers: { Authorization: `Bearer ${token}` } })
      
      if (res?.data?.success) {
        Swal.fire({
          title: 'created',
          text: res.data.message,
          icon: "success"
        })
        reset()
      } else {
        Swal.fire({
          title: 'failed',
          text: res.data.message,
          icon: "error"
        })
      }

    } catch (error) {
      Swal.fire({
        title: 'failed',
        text: error.response.data.message,
        icon: "error"
      })
    }
  }


  return (
    <>
      <div className="container-fluid afterLoginWallpaper p-5">

        <div className='col-8 col-md-3 ms-5  rounded shadow p-3 text-light signup'>


          <div>

            <h2 className='text-light text-center'> Create Todo Task</h2>
            <form onSubmit={handleSubmit(handleRegister)} autoComplete='off'>
              <label>Name</label>
              <input type='text'{...register('name')} className='form-control mb-3' placeholder='Enter your task name' />
              {errors?.name && <p className='text-danger'>{errors?.name?.message}</p>}
              <label>status</label>
              <input type='text' list="options" {...register('status')} className='form-control mb-3' placeholder='Enter your task status' />
              <datalist id="options">
                <option value="pending">pending</option>
                <option value="in-progress">in-progress</option>
                <option value="end-point">end-point</option>
                <option value="completed">completed</option>
                <option value="rejected">rejected</option>
              </datalist>
              {errors?.status && <p className='text-danger'>{errors?.status?.message}</p>}
              <label>priority</label>
              <input type='text' {...register('priority')} className='form-control mb-3' placeholder='Enter your priority' />
              {errors?.priority && <p className='text-danger'>{errors?.priority?.message}</p>}
              <label>description</label>
              <input type='text'{...register('description')} className='form-control mb-3' placeholder='Enter description' />
              {errors?.description && <p className='text-danger'>{errors?.description?.message}</p>}
              <button type='submit' value="Register" className='form-control btn btn-secondary text-light'>Create</button>
              <p className='text-center   pt-2 pb-0 mb-0'>

              </p>
            </form>
          </div>


        </div>
      </div>
    </>
  )
}

export default CreateTodo
 
