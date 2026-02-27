import axios from 'axios'
import React, { useEffect } from 'react'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Swal from 'sweetalert2'
import WithAuth from '../HOC/WithAuth'

const GetTodo = () => {

    const nav = useNavigate()
    useEffect(() => {
        getUserData()
    }, [])

    const statusCode= [{code:"completed",textColor:"text-success"},{code:"pending", textColor:"text-warning"},{code:"in-progress", textColor:"text-primary"},{code:"rejected", textColor:"text-danger"}]

    const [usersdata, setusersdata] = useState([])
    const getUserData = async () => {
        const token = JSON.parse(localStorage.getItem("token"))
        const username = JSON.parse(localStorage.getItem("Username"))

        const getData = await axios.get(`http://localhost:8800/api/todo-list/:${username}`, { headers: { Authorization: `Bearer ${token}` } })
        const result = getData.data
        setusersdata(result.todo)
    }

    const handleDelete = async (id) => {
        const token = JSON.parse(localStorage.getItem("token"))
        Swal.fire({
            title: 'delete',
            text: "Are you sure want to delete",
            icon: 'warning',
            showCancelButton: true,
            confirmButtonColor: '#3085d6',
            cancelButtonColor: '#d33',
            confirmButtonText: 'Yes'
        }).then(async (result) => {
            if (result.isConfirmed) {
                const result = await axios.delete(`http://localhost:8800/api/todo-delete/${id}`, { headers: { Authorization: `Bearer ${token}` } })
                Swal.fire(
                    'Deleted!',
                    'Your file has been deleted.',
                    'success'
                )
                getUserData()
            }

        })

    }

    const handleUpdate = async (item) => {
        nav('/updateTodo', { state: item })
    }
    return (
        <>
            {/* <button type='button' className='btn btn-warning mt-4' onClick={getUserData}> get data </button> */}
            <div className="row">
                <div className="col-sm-1"></div>
                <div className="col-sm-10">
                    <table className='table mt-5  table-striped table-hover'>
                        <thead className='table-dark text-center'>
                            <tr> 
                                <th>Date</th>
                                <th> Id</th>
                                <th> Name</th>
                                <th> status</th>
                                <th> priority</th>
                                <th> description</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody className='table-secondary'>
                            {
                                usersdata.length == 0 ? <tr><td><p className='text-dark mt-3 fs-2'>No task found..</p></td></tr> :

                                    usersdata.map((item, index) => {
                                        const matchedStatus= statusCode.find((status)=>status.code===item.status);
                                        return (
                                            <tr key={index} className='text-center'>
                                                <td>{ new Date(item?.createdAt).toLocaleDateString()}</td>
                                                <td>{item._id}</td>
                                                <td>{item.name}</td>
                                                <td className={`${matchedStatus ? matchedStatus.textColor : "text-dark" }`}>
                                                    {item.status}
                                                </td>
                                                <td>{item.priority}</td>
                                                <td>{item.description}</td>
                                                <td className='text-center'>
                                                    <button className='btn btn-danger me-3' onClick={() => handleDelete(item._id)}>Del</button>
                                                    <button className='btn btn-primary' onClick={() => handleUpdate(item)}>Edit</button>
                                                </td>
                                            </tr>
                                        )
                                    })


                            }

                        </tbody>
                    </table>
                </div>
                <div className="col-sm-1"></div>
            </div>

        </>
    )
}

export default WithAuth(GetTodo)
 