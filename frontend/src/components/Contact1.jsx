import React, { useState } from 'react'

import { useNavigate } from 'react-router-dom';
import axios from 'axios';

function Contact1() {
  const[name, setName] = useState()
  const[email, setEmail] = useState()
  const[message, setMessage] = useState()
  const navigate = useNavigate()

  const handleSubmit = (e) =>{
    e.preventDefault()
    axios.post('http://localhost:8000/message',{name,  email, message, })
    .then(result => {
      console.log(result)
      if(result.data === "Success"){}
        alert("send message successful")
        navigate('/')
    })
    .catch(err=> console.log(err))
   
}
  return (
    <>
    <section class="body-font relative bg-gray-900 text-gray-400">

<div class="container mx-auto px-5 py-24">
<form onSubmit={handleSubmit}>
  <div class="mb-12 flex w-full flex-col text-center">
  
    <h1 class="title-font mb-4 text-2xl font-medium text-white sm:text-3xl">Contact Us</h1>
    <p class="mx-auto text-base leading-relaxed lg:w-2/3">Some books are so familiar that reading them is like being home again
    </p>
  </div>

  <div class="mx-auto md:w-2/3 lg:w-1/2">
    <div class="-m-2 flex flex-wrap">

     
      <div class="w-1/2 p-2">
        <div class="relative">
          <input type="text" id="name" name="name" class="peer w-full rounded border border-gray-700 bg-gray-800 bg-opacity-40 py-1 px-3 text-base leading-8 text-gray-100 placeholder-transparent outline-none transition-colors duration-200 ease-in-out focus:border-indigo-500 focus:bg-gray-900 focus:ring-2 focus:ring-indigo-900" placeholder="Name"onChange={(e) => setName(e.target.value)} />
          <label for="name" class="absolute left-3 -top-6 bg-transparent text-sm leading-7 text-indigo-500 transition-all peer-placeholder-shown:left-3 peer-placeholder-shown:top-2 peer-placeholder-shown:bg-gray-900 peer-placeholder-shown:text-base peer-placeholder-shown:text-gray-500 peer-focus:left-3 peer-focus:-top-6 peer-focus:text-sm peer-focus:text-indigo-500">Name</label>
        </div>
      </div>
            <div class="w-1/2 p-2">
              <div class="relative">
                 <input type="email" id="email" name="email" class="peer w-full rounded border border-gray-700 bg-gray-800 bg-opacity-40 py-1 px-3 text-base leading-8 text-gray-100 placeholder-transparent outline-none transition-colors duration-200 ease-in-out focus:border-indigo-500 focus:bg-gray-900 focus:ring-2 focus:ring-indigo-900" placeholder="Email "onChange={(e) => setEmail(e.target.value)} />
                    <label for="email" class="absolute left-3 -top-6 bg-transparent text-sm leading-7 text-indigo-500 transition-all peer-placeholder-shown:left-3 peer-placeholder-shown:top-2 peer-placeholder-shown:bg-gray-900 peer-placeholder-shown:text-base peer-placeholder-shown:text-gray-500 peer-focus:left-3 peer-focus:-top-6 peer-focus:text-sm peer-focus:text-indigo-500">Email</label>
                </div>
               </div>
      <div class="mt-4 w-full p-2">
        <div class="relative">
          <textarea id="message" name="message" class="peer h-32 w-full resize-none rounded border border-gray-700 bg-gray-800 bg-opacity-40 py-1 px-3 text-base leading-6 text-gray-100 placeholder-transparent outline-none transition-colors duration-200 ease-in-out focus:border-indigo-500 focus:bg-gray-900 focus:ring-2 focus:ring-indigo-900" placeholder="Message"onChange={(e) => setMessage(e.target.value)}></textarea>
          <label for="message" class="absolute left-3 -top-6 bg-transparent text-sm leading-7 text-indigo-500 transition-all peer-placeholder-shown:left-3 peer-placeholder-shown:top-2 peer-placeholder-shown:bg-gray-900 peer-placeholder-shown:text-base peer-placeholder-shown:text-gray-500 peer-focus:left-3 peer-focus:-top-6 peer-focus:text-sm peer-focus:text-indigo-500">Message</label>
        </div>
      </div>
      <div class="w-full p-2">
        <button class="mx-auto flex rounded border-0 bg-indigo-500 py-2 px-8 text-lg text-white hover:bg-indigo-600 focus:outline-none">Send</button>
      </div>

    </div>
    
   </div>
 </form>

</div>

</section>
    </>
  )
}

export default Contact1
