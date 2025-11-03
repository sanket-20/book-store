import React from 'react'

function Navbar2() {
  return (
    <>
     

<nav class="bg-white border-gray-200 dark:bg-gray-900">
  <div class="max-w-screen-xl flex flex-wrap items-center justify-between mx-auto p-4">
  <a href="/" class="flex items-center space-x-3 rtl:space-x-reverse">
      <img src="data:image/jpeg;base64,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" class="h-8" alt="Flowbite Logo" />
      <span class="self-center text-2xl font-semibold whitespace-nowrap dark:text-white"> BHARAT BOOK STORE</span>
  </a>
  <div class="flex md:order-2 space-x-3 md:space-x-0 rtl:space-x-reverse">
   <a href='Loginpage'>  <button href="/" type="button" class="text-white bg-blue-700 hover:bg-blue-800 focus:ring-4 focus:outline-none focus:ring-blue-300 font-medium rounded-lg text-sm px-4 py-2 text-center dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800">LOGIN</button></a>
      <button data-collapse-toggle="navbar-cta" type="button" class="inline-flex items-center p-2 w-10 h-10 justify-center text-sm text-gray-500 rounded-lg md:hidden hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-gray-200 dark:text-gray-400 dark:hover:bg-gray-700 dark:focus:ring-gray-600" aria-controls="navbar-cta" aria-expanded="false">
        <span class="sr-only">Open main menu</span>
        <svg class="w-5 h-5" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 17 14">
            <path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M1 1h15M1 7h15M1 13h15"/>
        </svg>
    </button>
  </div>
  <div class="items-center justify-between hidden w-full md:flex md:w-auto md:order-1" id="navbar-cta">
    <ul class="flex flex-col font-medium p-4 md:p-0 mt-4 border border-gray-100 rounded-lg bg-gray-50 md:space-x-8 rtl:space-x-reverse md:flex-row md:mt-0 md:border-0 md:bg-white dark:bg-gray-800 md:dark:bg-gray-900 dark:border-gray-700">
      <li>
        <a href="/" class="block py-2 px-3 md:p-0 text-white bg-blue-700 rounded md:bg-transparent md:text-blue-700 md:dark:text-blue-500" aria-current="page">Home</a>
      </li>
      <li>
        <a href="/About" class="block py-2 px-3 md:p-0 text-gray-900 rounded hover:bg-gray-100 md:hover:bg-transparent md:hover:text-blue-700 md:dark:hover:text-blue-500 dark:text-white dark:hover:bg-gray-700 dark:hover:text-white md:dark:hover:bg-transparent dark:border-gray-700">About</a>
      </li>
      <li>
        <a href="/Userlogin" class="block py-2 px-3 md:p-0 text-gray-900 rounded hover:bg-gray-100 md:hover:bg-transparent md:hover:text-blue-700 md:dark:hover:text-blue-500 dark:text-white dark:hover:bg-gray-700 dark:hover:text-white md:dark:hover:bg-transparent dark:border-gray-700">Userlogin</a>
      </li>
      <li>
        <a href="/Contact" class="block py-2 px-3 md:p-0 text-gray-900 rounded hover:bg-gray-100 md:hover:bg-transparent md:hover:text-blue-700 md:dark:hover:text-blue-500 dark:text-white dark:hover:bg-gray-700 dark:hover:text-white md:dark:hover:bg-transparent dark:border-gray-700">Contact</a>
      </li>
      <li>
        <a href="/adminlogin" class="block py-2 px-3 md:p-0 text-gray-900 rounded hover:bg-gray-100 md:hover:bg-transparent md:hover:text-blue-700 md:dark:hover:text-blue-500 dark:text-white dark:hover:bg-gray-700 dark:hover:text-white md:dark:hover:bg-transparent dark:border-gray-700">Adminlogin</a>
      </li>
    </ul>
  </div>
  </div>
</nav>
 
    </>
  )
}

export default Navbar2
