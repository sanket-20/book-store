import React from 'react';
import transport from '../Image/Bookstore home.jpg';

function Homepage() {
  return (
    <div className="h-full">
     
      <section
        className="h-screen bg-cover bg-center bg-no-repeat relative"
        style={{ backgroundImage: `url(${transport})` }}
      >
        {/* Optional Overlay */}
        <div className="absolute inset-0 bg-black opacity-50"></div>

        {/* Content Overlay */}
        <div className="relative z-10 flex flex-col items-center justify-center h-full text-center text-white px-4">
          <h1 className="text-4xl font-bold uppercase mb-4">
            WEL-COME TO BHARAT BOOK STORE
          </h1>
          <p className="text-lg mb-6">
            READING AND WATCHING BOOK
          </p>
          <a href='/register'
          className="px-6 py-3 bg-blue-600 rounded-md hover:bg-blue-700 transition">
            Signup
          </a>
        </div>
      </section>

     </div>
      
    
  );
}





export default Homepage;



