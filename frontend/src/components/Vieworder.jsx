import React, { useEffect, useState } from 'react'
import axios from "axios"
import { Link } from 'react-router-dom'

const Vieworder = () => {
    const [orders, setOrders] =useState([])
    useEffect(()=>{
       axios.get('http://localhost:8000/getOrders')
       .then(orders => setOrders(orders.data))
       .catch(err => console.log(err))
    },[]);

    const handleDelete = (id) => {
        axios.delete('http://localhost:8000/deleteOrder/'+id)
        .then(res => {console.log(res)
            window.location.reload()}
            )
            alert("Delete order successfull")
        .catch(err => console.log(err))
    }

  return (
    <>
        <div class="m-5">
        <table class="min-w-full divide-y divide-gray-200 border-collapse border border-black ">
    <thead>
        <tr>
            <th class="px-6 py-3  text-xm font-medium bg-green-600 text-black uppercase tracking-wider  border border-slate-400 text-center">SR.NO</th>
            <th class="px-6 py-3  text-xm font-medium bg-green-600 text-black uppercase tracking-wider  border border-slate-400 text-center">Book_id</th>
            <th class="px-6 py-3 text-center text-xm font-medium  bg-green-600 text-black uppercase tracking-wider  border border-slate-400">Book_name</th>
            <th class="px-6 py-3 text-center text-xm font-medium text-black  bg-green-600 uppercase tracking-wider  border border-slate-400">Price</th>
            <th class="px-6 py-3 text-center text-xm font-medium text-black uppercase tracking-wider  bg-green-600 border border-slate-400">Address</th>
            <th class="px-6 py-3 text-center text-xm font-medium text-black uppercase tracking-wider  bg-green-600 border border-slate-400">Action</th>
        </tr>
       
    </thead>
    <tbody class="bg-white divide-y divide-gray-200">
    {orders.map((order, index)=>{
        return(  
            <tr>
            <td class="px-6 py-4 whitespace-nowrap  border border-slate-400">{index+1}</td>
            <td class="px-6 py-4 whitespace-nowrap  border border-slate-400">{order.book_id}</td>
            <td class="px-6 py-4 whitespace-nowrap  border border-slate-400">{order.book_name}</td>
            <td class="px-6 py-4 whitespace-nowrap  border border-slate-400">{order.price}</td>
            <td class="px-6 py-4 whitespace-nowrap  border border-slate-400">{order.address}</td>
            
            
            <td class="px-6 py-4 whitespace-nowrap  border border-slate-400">
            
                
                <button class="ml-2 px-4 py-2 font-medium text-white bg-red-600 rounded-md hover:bg-red-500 focus:outline-none focus:shadow-outline-red active:bg-red-600 transition duration-150 ease-in-out"onClick={(e) => handleDelete(order._id.trim())}>Delete</button>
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

export default Vieworder