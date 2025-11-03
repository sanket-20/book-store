import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import {} from 'react-router-dom';

function AdminRegister( ) {
    const [name, setName] = useState()
    const [username, setUsername] = useState()
    const [email, setEmail] = useState()
    const [password, setPassword] = useState()
    const [confirmpassword, setConfirmpassword] = useState()
    const navigate = useNavigate()

    const handleSubmit = (e) =>{
        e.preventDefault()
        axios.post('http://localhost:8000/admin',{name, username, email, password, confirmpassword})
        .then(result => {console.log(result)
            alert("Registration Successfully....")
            navigate('/adminlogin')
        })
        .catch(err=> console.log(err))
       
    }

    return (
        <>
            <div>
                <div className="min-h-screen  flex flex-col justify-center mt-0 sm:px-6 lg:px-8 scroll-pt-16 bg-no-repeat bg-cover bg-center  shadow-2xl bg-[url('https://e0.pxfuel.com/wallpapers/461/488/desktop-wallpaper-books-background-bookstore.jpg')]">
                    <div className="ml-24">
                        
                      <span className="mt-6  ml-16 pl-2 text-5xl leading-9 font-extrabold text-black"> <img className=" h-10 ml-32 w-auto" src="https://www.svgrepo.com/show/301692/login.svg" alt="Workflow" /> Create admin account
                      
                          
                       
                      </span>
                    </div>

                    <div className="mt-8  ml-16 w-[450px]">
                        <div className=" bg-blue-500 py-8 px-4 shadow sm:rounded-lg sm:px-10 bg-transparent">
                            <form onSubmit={handleSubmit} >
                                <div>
                                    <label htmlFor="name" className="block text-sm  leading-5 font-bold text-black">Name</label>
                                    <div className="mt-1 relative rounded-md shadow-sm">
                                        <input
                                            id="name"  
                                            onChange={(e) => setName(e.target.value)}                                          
                                            name="name"
                                            placeholder="Enter name"
                                            type="text"
                                            required
                                            className="appearance-none block w-full px-3 py-2 border border-gray-300 rounded-md placeholder-white focus:outline-none focus:shadow-outline-blue focus:border-blue-300 transition duration-150 ease-in-out sm:text-sm sm:leading-5  bg-transparent"
                                            
                                        />
                                    </div>
                                </div>

                                <div className="mt-6">
                                    <label htmlFor="username" className="block text-sm font-bold leading-5 mx-auto text-black">Username</label>
                                    <div className="mt-1 flex rounded-md shadow-sm">
                                       
                                        <input
                                            id="username"
                                            onChange={(e) => setUsername(e.target.value)}
                                            name="username"
                                            placeholder="Enter usernmae"
                                            type="text"
                                            required
                                            className="fappearance-none block w-full px-3 py-2 border border-gray-300 rounded-md placeholder-white focus:outline-none focus:shadow-outline-blue focus:border-blue-300 transition duration-150 ease-in-out sm:text-sm sm:leading-5  bg-transparent"
                                            
                                        />
                                    </div>
                                </div>

                                <div className="mt-6">
                                    <label htmlFor="email" className="block text-sm font-bold leading-5 text-black">Email address</label>
                                    <div className="mt-1 relative rounded-md shadow-sm">
                                        <input
                                            id="email"
                                            onChange={(e) => setEmail(e.target.value)}
                                            name="email"
                                            placeholder="@gmail.com"
                                            type="email"
                                            required
                                            className="  bg-transparent appearance-none block w-full px-3 py-2 border border-gray-300 rounded-md placeholder-white focus:outline-none focus:shadow-outline-blue focus:border-blue-300 transition duration-150 ease-in-out sm:text-sm sm:leading-5"
                                            
                                        />
                                    </div>
                                </div>

                                <div className="mt-6">
                                    <label htmlFor="password" className="block text-sm font-bold leading-5 text-black">Password</label>
                                    <div className="mt-1 rounded-md shadow-sm">
                                        <input
                                            id="password"
                                            onChange={(e) => setPassword(e.target.value)}
                                            name="password"
                                            placeholder=""
                                            type="password"
                                            required
                                            className="appearance-none  bg-transparent block w-full px-3 py-2 border border-gray-300 rounded-md placeholder-white focus:outline-none focus:shadow-outline-blue focus:border-blue-300 transition duration-150 ease-in-out sm:text-sm sm:leading-5"
                                            
                                        />
                                    </div>
                                </div>

                                <div className="mt-6">
                                    <label htmlFor="confirmPassword" className="block text-sm font-bold leading-5 text-black">Confirm Password</label>
                                    <div className="mt-1 rounded-md shadow-sm">
                                        <input
                                            id="confirmPassword"
                                            onChange={(e) => setConfirmpassword(e.target.value)}
                                            name="confirmPassword" // Corrected name here
                                            placeholder=""
                                            type="password"
                                            required
                                            className="appearance-none  bg-transparent block w-full px-3 py-2 border border-gray-300 rounded-md placeholder-white focus:outline-none focus:shadow-outline-blue focus:border-blue-300 transition duration-150 ease-in-out sm:text-sm sm:leading-5"
                                           
                                        />
                                    </div>
                                </div>

                               
                                   <div className="flex flex-row">
                                   
                                        <button
                                            type="submit"
                                            className="w-20 h-10 mt-8 inline-flex items-center justify-center px-5 py-2 text-lg font-bold text-white transition-all duration-200 bg-gray-900 font-pj rounded-xl focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-900"
                                        >
                                            Submit
                                        </button>

                                        <div class="relative inline-flex  group">
        <div
            class="absolute w-24 h-11 mt-8 ml-3  transitiona-all duration-1000 opacity-70 -inset-px bg-gradient-to-r from-[#44BCFF] via-[#FF44EC] to-[#FF675E] rounded-xl blur-lg group-hover:opacity-100 group-hover:-inset-1 group-hover:duration-200 animate-tilt">
        </div>
        <a href="/adminlogin" title="Get quote now"
            class=" w-20 h-10 mt-8 ml-3 relative inline-flex items-center justify-center px-5 py-2 text-lg font-bold text-white transition-all duration-200 bg-gray-900 font-pj rounded-xl focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-900"
            role="button">Login
        </a>
    </div>
                                    </div>
                                    
                                
                            </form>

                          
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
};

export default AdminRegister;