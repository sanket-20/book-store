import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import {} from 'react-router-dom';

function Register( ) {
    const [name, setName] = useState()
    const [username, setUsername] = useState()
    const [email, setEmail] = useState()
    const [password, setPassword] = useState()
    const [confirmpassword, setConfirmpassword] = useState()
    const navigate = useNavigate()

    const handleSubmit = (e) =>{
        e.preventDefault()
        axios.post('http://localhost:8000/user',{name, username, email, password, confirmpassword})
        .then(result => {console.log(result)
            alert("registration successful")
            navigate('/Loginpage')
        })
        .catch(err=> console.log(err))
       
    }

    return (
        <>
            <div class="mt-16">
                <div className="min-h-screen  flex flex-col justify-center mt-0 sm:px-6 lg:px-8 scroll-pt-16 bg-no-repeat bg-cover bg-center  shadow-2xl  bg-[url('https://media.istockphoto.com/photos/blur-image-of-book-store-on-shelf-picture-id491406116?k=6&m=491406116&s=612x612&w=0&h=qd_B1hF6F-jISqaIAV64RZIbks_4I8OOn3TVDMw3JjQ=')]">
                    <div className="sm:mx-auto sm:w-full sm:max-w-md">
                        <img className="mx-auto h-10 w-auto" src="https://www.svgrepo.com/show/301692/login.svg" alt="Workflow" />
                        <h2 className="mt-6 text-center text-3xl leading-9 font-extrabold text-white-500">
                            Create New Account
                        </h2>
                    </div>

                    <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
                        <div className="bg-white py-8 px-4 shadow sm:rounded-lg sm:px-10">
                            <form onSubmit={handleSubmit}>
                                <div>
                                    <label htmlFor="name" className="block text-sm font-medium leading-5 text-gray-700">Name</label>
                                    <div className="mt-1 relative rounded-md shadow-sm">
                                        <input
                                            id="name"  
                                            onChange={(e) => setName(e.target.value)}                                          
                                            name="name"
                                            placeholder="enter name"
                                            type="text"
                                            required
                                            className="appearance-none block w-full px-3 py-2 border border-gray-300 rounded-md placeholder-gray-400 focus:outline-none focus:shadow-outline-blue focus:border-blue-300 transition duration-150 ease-in-out sm:text-sm sm:leading-5"
                                            
                                        />
                                    </div>
                                </div>

                                <div className="mt-6">
                                    <label htmlFor="username" className="block text-sm font-medium leading-5 text-gray-700">Username</label>
                                    <div className="mt-1 flex rounded-md shadow-sm">
                                        <span className="inline-flex h-10 items-center px-3 rounded-l-md border border-r-0 border-gray-300 bg-gray-50 text-gray-500 sm:text-sm">
                                            Username
                                        </span>
                                        <input
                                            id="username"
                                            onChange={(e) => setUsername(e.target.value)}
                                            name="username"
                                            placeholder="enter user name"
                                            type="text"
                                            required
                                            className="flex-1 border border-gray-300 form-input pl-3 block w-full rounded-none rounded-r-md transition duration-150 ease-in-out sm:text-sm sm:leading-5"
                                            
                                        />
                                    </div>
                                </div>

                                <div className="mt-6">
                                    <label htmlFor="email" className="block text-sm font-medium leading-5 text-gray-700">Email address</label>
                                    <div className="mt-1 relative rounded-md shadow-sm">
                                        <input
                                            id="email"
                                            onChange={(e) => setEmail(e.target.value)}
                                            name="email"
                                            placeholder="@gmail.com"
                                            type="email"
                                            required
                                            className="appearance-none block w-full px-3 py-2 border border-gray-300 rounded-md placeholder-gray-400 focus:outline-none focus:shadow-outline-blue focus:border-blue-300 transition duration-150 ease-in-out sm:text-sm sm:leading-5"
                                            
                                        />
                                    </div>
                                </div>

                                <div className="mt-6">
                                    <label htmlFor="password" className="block text-sm font-medium leading-5 text-gray-700">Password</label>
                                    <div className="mt-1 rounded-md shadow-sm">
                                        <input
                                            id="password"
                                            onChange={(e) => setPassword(e.target.value)}
                                            name="password"
                                            placeholder=""
                                            type="password"
                                            required
                                            className="appearance-none block w-full px-3 py-2 border border-gray-300 rounded-md placeholder-gray-400 focus:outline-none focus:shadow-outline-blue focus:border-blue-300 transition duration-150 ease-in-out sm:text-sm sm:leading-5"
                                            
                                        />
                                    </div>
                                </div>

                                <div className="mt-6">
                                    <label htmlFor="confirmPassword" className="block text-sm font-medium leading-5 text-gray-700">Confirm Password</label>
                                    <div className="mt-1 rounded-md shadow-sm">
                                        <input
                                            id="confirmpassword"
                                            onChange={(e) => setConfirmpassword(e.target.value)}
                                            name="confirmPassword" // Corrected name here
                                            placeholder=""
                                            type="password"
                                            required
                                            className="appearance-none block w-full px-3 py-2 border border-gray-300 rounded-md placeholder-gray-400 focus:outline-none focus:shadow-outline-blue focus:border-blue-300 transition duration-150 ease-in-out sm:text-sm sm:leading-5"
                                           
                                        />
                                    </div>
                                </div>

                                <div className="mt-6">
                                    <span className="block w-full rounded-md shadow-sm">
                                        <button
                                            type="submit"
                                            className="w-full flex justify-center py-2 px-4 border border-transparent text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-500 focus:outline-none focus:border-indigo-700 focus:shadow-outline-indigo active:bg-indigo-700 transition duration-150 ease-in-out"
                                        >
                                            Submit
                                        </button>
                                    </span>
                                </div>
                            </form>

                          
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
};

export default Register;