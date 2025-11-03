import React, { useEffect, useState } from 'react'
import axios from "axios"
import { Link } from 'react-router-dom'

const User = () => {
    const [users, setUsers] =useState([])
    useEffect(()=>{
       axios.get('http://localhost:8000/getUsers')
       .then(users => setUsers(users.data))
       .catch(err => console.log(err))
    },[]);

    const handleDelete = (id) => {
        axios.delete('http://localhost:8000/deleteUser/'+id)
        .then(res => {console.log(res)
            window.location.reload()}
            )
            alert("Delete successfuly...")
        .catch(err => console.log(err))
    }

  return (
    <>
        <div class="m-5">
        <table class="min-w-full divide-y divide-gray-200 border-collapse border border-black ">
    <thead>
        <tr>
            <th class="px-6 py-3  text-xm font-medium bg-green-600 text-black uppercase tracking-wider  border border-slate-400 text-center">SR.NO</th>
            <th class="px-6 py-3  text-xm font-medium bg-green-600 text-black uppercase tracking-wider  border border-slate-400 text-center">Name</th>
            <th class="px-6 py-3 text-center text-xm font-medium  bg-green-600 text-black uppercase tracking-wider  border border-slate-400">User Name</th>
            <th class="px-6 py-3 text-center text-xm font-medium text-black  bg-green-600 uppercase tracking-wider  border border-slate-400">Email</th>
            <th class="px-6 py-3 text-center text-xm font-medium text-black uppercase  bg-green-600 tracking-wider  border border-slate-400">Passward</th>
            <th class="px-6 py-3 text-center text-xm font-medium text-black uppercase tracking-wider  bg-green-600  border border-slate-400">Confirm Passward</th>
            <th class="px-6 py-3 text-center text-xm font-medium text-black uppercase tracking-wider  bg-green-600 border border-slate-400">Action</th>
        </tr>
       
    </thead>
    <tbody class="bg-white divide-y divide-gray-200">
    {users.map((user, index)=>{
        return(  
            <tr>
            <td class="px-6 py-4 whitespace-nowrap  border border-slate-400">{index+1}</td>
            <td class="px-6 py-4 whitespace-nowrap  border border-slate-400">{user.name}</td>
            <td class="px-6 py-4 whitespace-nowrap  border border-slate-400">{user.username}</td>
            <td class="px-6 py-4 whitespace-nowrap  border border-slate-400">{user.email}</td>
            <td class="px-6 py-4 whitespace-nowrap  border border-slate-400">{user.password}</td>
            <td class="px-6 py-4 whitespace-nowrap  border border-slate-400">{user.confirmpassword}</td>
            
            <td class="px-6 py-4 whitespace-nowrap  border border-slate-400">
                <Link
                to={`/update/${user._id.trim()}`} class="px-4 py-2 font-medium text-white bg-blue-600 rounded-md hover:bg-blue-500 focus:outline-none focus:shadow-outline-blue active:bg-blue-600 transition duration-150 ease-in-out">update</Link>
                
                <button class="ml-2 px-4 py-2 font-medium text-white bg-red-600 rounded-md hover:bg-red-500 focus:outline-none focus:shadow-outline-red active:bg-red-600 transition duration-150 ease-in-out"onClick={(e) => handleDelete(user._id.trim())}>Delete</button>
            </td>
        </tr>
        );
    })}
        
      
    </tbody>
</table>
        </div>
    </>
  )
}

export default User 