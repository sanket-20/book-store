import React from 'react'
import { useState } from 'react';
import { useNavigate } from "react-router-dom";
import axios from 'axios';
import {} from "react-router-dom"

function Login() {
    
    const [email, setEmail] = useState()
    const [password, setPassword] = useState()
    
    const navigate = useNavigate()

    const handleSubmit = (e) =>{
        e.preventDefault()
        axios.post('http://localhost:8000/login',{ email, password})
        .then(result => {
            console.log(result)
            if(result.data === "Success"){
                alert("login successful") 
                navigate('/hero')
            } else {
                alert("passeord incorrect")
            }
            
        })
        .catch(err=> console.log(err))
        
       
    }

  return (
    <>
        <div>
             
       
        <div class="scroll-pt-16 bg-no-repeat bg-cover bg-center mt-5 shadow-2xl bg-[url('https://static.vecteezy.com/system/resources/previews/022/021/266/large_2x/blurred-classroom-with-bookshelves-based-on-defocussed-effect-abstract-blurred-empty-university-library-interior-space-use-for-background-or-backdrop-in-bookstore-business-or-education-concepts-photo.jpg')] " >
    <div class="h-screen flex justify-center items-center">
        <div class=" mx-4 p-8 rounded shadow-md w-full md:w-1/2 lg:w-1/3">
            <h1 class="text-3xl font-bold mb-8 text-center">Login</h1>
            <form onSubmit={handleSubmit}>
                <div class="mb-4">
                    <label class="block font-semibold text-black mb-2" for="email">
                        Email Address
                    </label>
                    <input
                        class="border rounded w-full py-2 px-3 bg-transparent leading-tight focus:outline-none focus:shadow-outline"
                        id="email"
                        onChange={(e) => setEmail(e.target.value)}
                         type="email" placeholder="Enter your email address" />
                </div>
                <div class="mb-4">
                    <label class=" block font-semibold text-black mb-2" for="password">
                        Password
                    </label>
                    <input
                        class="border rounded w-full py-2 px-3 text-black bg-transparent mb-3 leading-tight focus:outline-none focus:shadow-outline"
                        id="password"
                        onChange={(e) => setPassword(e.target.value)}
                         type="password" placeholder="Enter your password" />
                    <a class="text-gray-600 hover:text-gray-800 bg-transparent" href="#">Forgot your password?</a>
                </div>
                <div class="mb-6">
                    <button
                        class="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline"
                        type="submit">
                        Login
                    </button>
                </div >
                <a href='/register' class="text-black ">create Account</a>
            </form>
        </div>
    </div>
</div>
      
    
        </div>
    </>
  )
}

export default Login