import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';

const Service = () => {
    
    const [service, setServices] =useState([])
    useEffect(()=>{
       axios.get('http://localhost:8000/getServices')
       .then(services => setServices(services.data))
       .catch(err => console.log(err))
    },[]);

  
    return (
        <>
           
            <section
                id="Projects"
                className="w-full mx-auto mt-16 bg-indigo-950 py-10 px-5 grid gap-10 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3"
            >
              
                {service.map((service, index) => {
                    return (
                        <div
                            key={index}
                            className="m-5 w-full bg-white shadow-md rounded-xl duration-500 hover:scale-105 hover:shadow-xl"
                        >
                            <a href="#">
                                <img
                                    src="https://thumbs.dreamstime.com/b/old-books-wooden-table-library-vintage-style-ai-generated-content-design-background-instagram-facebook-wall-323974717.jpg"
                                    alt="Service"
                                    className="object-cover h-48 w-full rounded-t-xl"
                                />
                            </a>

                            <div className="p-4">
                                <span className="text-yellow-500 font-bold text-2xl block mb-3">
                                    Book Store
                                </span>

                                <div className="flex justify-center items-center mb-2">
                                    <p className="text-blue-600 text-lg">book_no.:</p>
                                    <span class="text-lg font-bold text-black">
                                       {index+1}
                                       </span>
                                </div>

                                <div className="flex justify-center items-center mb-2">
                                    <p className="text-blue-600 text-lg">book_name :</p>
                                    <span className="text-lg font-bold text-black">
                                        {service.book_name}
                                    </span>
                                </div>

                                <div className="flex justify-center items-center mb-2">
                                    <p className="text-blue-600 text-lg">Price:</p>
                                    <span className="text-lg font-bold text-black">
                                        {service.price}
                                    </span>
                                </div>

                                

                                <Link  to={`/order/${service._id.trim()}`} className="justify-centerw-full h-12 font-medium text-white bg-blue-600 rounded-md hover:bg-blue-500 focus:outline-none focus:shadow-outline-blue active:bg-blue-600 transition duration-150 ease-in-out text-center ">
                                    Book
                                </Link>
                            </div>
                        </div>
                    );
                })}
            </section>
        </>
    );
};

export default Service;