import React from 'react'

function Navbar3() {
  return (
    <>
      

<nav class="bg-white dark:bg-gray-900 fixed w-full z-20 top-0 start-0 border-b border-gray-200 dark:border-gray-600">
  <div class="max-w-screen-xl flex flex-wrap items-center justify-between mx-auto p-4">
  <a href="/" class="flex items-center space-x-3 rtl:space-x-reverse">
      <img src="data:image/png;base64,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" class="h-8" alt="Flowbite Logo"/>
      <span class="self-center text-2xl font-semibold whitespace-nowrap dark:text-white"> BHARAT BOOK STORE</span>
  </a>
  <div class="flex md:order-2 space-x-3 md:space-x-0 rtl:space-x-reverse">
  <a href='Loginpage'>  <button type="button" class="text-white bg-blue-700 hover:bg-blue-800 focus:ring-4 focus:outline-none focus:ring-blue-300 font-medium rounded-lg text-sm px-4 py-2 text-center dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800">LOGOUT</button></a>
      <button data-collapse-toggle="navbar-sticky" type="button" class="inline-flex items-center p-2 w-10 h-10 justify-center text-sm text-gray-500 rounded-lg md:hidden hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-gray-200 dark:text-gray-400 dark:hover:bg-gray-700 dark:focus:ring-gray-600" aria-controls="navbar-sticky" aria-expanded="false">
        <span class="sr-only">Open main menu</span>
        <svg class="w-5 h-5" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 17 14">
            <path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M1 1h15M1 7h15M1 13h15"/>
        </svg>
    </button>
  </div>
  <div class="items-center justify-between hidden w-full md:flex md:w-auto md:order-1" id="navbar-sticky">
    <ul class="flex flex-col p-4 md:p-0 mt-4 font-medium border border-gray-100 rounded-lg bg-gray-50 md:space-x-8 rtl:space-x-reverse md:flex-row md:mt-0 md:border-0 md:bg-white dark:bg-gray-800 md:dark:bg-gray-900 dark:border-gray-700">
      <li>
        <a href="/" class="block py-2 px-3 text-white bg-blue-700 rounded md:bg-transparent md:text-blue-700 md:p-0 md:dark:text-blue-500" aria-current="page">Home</a>
      </li>
      <li>
        <a href="/About" class="block py-2 px-3 text-gray-900 rounded hover:bg-gray-100 md:hover:bg-transparent md:hover:text-blue-700 md:p-0 md:dark:hover:text-blue-500 dark:text-white dark:hover:bg-gray-700 dark:hover:text-white md:dark:hover:bg-transparent dark:border-gray-700">About</a>
      </li>
      
      <li>
        <a href="/Contact" class="block py-2 px-3 text-gray-900 rounded hover:bg-gray-100 md:hover:bg-transparent md:hover:text-blue-700 md:p-0 md:dark:hover:text-blue-500 dark:text-white dark:hover:bg-gray-700 dark:hover:text-white md:dark:hover:bg-transparent dark:border-gray-700">Contact</a>
      </li>
    </ul>
  </div>
  </div>
</nav>

    </>
  )
}

export default Navbar3
