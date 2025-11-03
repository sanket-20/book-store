import React from 'react'
import transport from '../image/herobook.jpg';

const Hero = () => {
  return (
    
    <div className="h-full">
      {/* Background Image Section */}
      <section
        className="h-screen bg-cover bg-center bg-no-repeat relative"
        style={{ backgroundImage: `url(${transport})` }}
      >
        {/* Optional Overlay */}
        <div className="absolute inset-0 bg-black opacity-50"></div>

        {/* Content Overlay */}
        <div className="relative z-10 flex flex-col items-center justify-center h-full text-center text-white px-4">
          <h1 className="text-4xl font-bold uppercase mb-4">
            Welcome to Our Book Store
          </h1>
          <p className="text-lg mb-6">
            Reliable and efficient transportation solutions tailored to your needs.
          </p>
          
        </div>
      </section>

     </div>
      
    
  );
  
  
}
  


export default Hero
