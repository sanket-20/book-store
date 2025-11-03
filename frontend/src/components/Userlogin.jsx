import React from 'react'

const Userlogin=() => {
  return (
    <div>
      <div class="flex">
    <div class="w-full md:w-1/2 bg-gray-100 p-8 mx-auto">
        <h1 class="text-4xl font-bold mb-8">Login Form</h1>
        <form>
            <div class="mb-4">
                <label class="block text-lg font-semibold">Username</label>
                <input type="text" class="w-full border bg-transparent px-4 py-2 rounded-lg" placeholder="Enter your username"/>
            </div>
            <div class="mb-6">
                <label class="block text-lg font-semibold">Password</label>
                <input type="password" class="w-full border bg-transparent px-4 py-2 rounded-lg" placeholder="Enter your password"/>
            </div>
            <button class="bg-blue-500 text-white font-semibold py-2 px-4 rounded-lg hover:bg-blue-600">Login</button>
        </form>
    </div>
    <div class="hidden md:block w-full md:w-1/2">
        <img src="https://picsum.photos/500/400" alt="Beautiful Image" class="object-cover w-full h-full"/>
    </div>
</div>
    </div>
  )
}

export default Userlogin
