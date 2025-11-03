import React from 'react'
import { useState } from 'react';


import { useNavigate } from "react-router-dom";
import axios from 'axios';
import {} from "react-router-dom"

function Adminlogin() {
    
    const [email, setEmail] = useState()
    const [password, setPassword] = useState()
    
    const navigate = useNavigate()

    const handleSubmit = (e) =>{
        e.preventDefault()
        axios.post('http://localhost:8000/adminlogin',{ email, password})
        .then(result => {
            console.log(result)
            if(result.data === "Success"){
                alert("Login Successfuly....")
                navigate('/dashbord')
            }else{
                alert("Password is incorect....")
            }
            
        })
        .catch(err=> console.log(err))
       
    }

  return (
    <>
        <div>
             
       
        <div class="bg-cover mt-16 bg-center bg-fixed" >
    <div class="h-screen flex justify-center items-center scroll-pt-16 bg-no-repeat bg-cover bg-center  shadow-2xl bg-[url('https://i.redd.it/a7quvudb5rv61.png')]">
        <div class=" mx-4 p-8 rounded shadow-md w-[400px] ml-[490px] justify-end bg-transparent">
            <h1 class="text-4xl font-bold mb-8  text-black text-center">Admin Login</h1>
            <form onSubmit={handleSubmit} >
                <div class="mb-4">
                    <label class="block  font-bold text-black mb-2" for="email">
                        Email Address
                    </label>
                    <input
                        class="border rounded w-full py-2 px-3 bg-transparent placeholder-white text-black leading-tight focus:outline-none focus:shadow-outline"
                        id="email"
                        onChange={(e) => setEmail(e.target.value)}
                         type="email"
                          placeholder="Enter Your Email" />
                </div>
                <div class="mb-4">
                    <label class="block font-bold text-black mb-2" for="password">
                        Password
                    </label>
                    <input
                        class=" bg-transparent border rounded w-full py-2 px-3  text-black placeholder-white mb-3 leading-tight focus:outline-none focus:shadow-outline"
                        id="password"
                        onChange={(e) => setPassword(e.target.value)}
                        type='password'
                          placeholder="Enter your password" />
                    <a class="text-black hover:text-yellow-500" href="#">Forgot your password?</a>
                </div>
                <div class="mb-6">
                    <button
                        class="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline"
                        type="submit">
                        Login
                    </button>
                    
                    
                </div>
                <a class="text-black hover:text-yellow-500 " href="/adminregister">create account</a>
                
            </form>
        </div>
    </div>
</div>
      
    
        </div>
    </>
  )
}

export default Adminlogin
