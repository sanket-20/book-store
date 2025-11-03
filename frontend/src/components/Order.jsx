import axios from 'axios';
import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';

function OrderUpdate() {
 const {id} = useParams()
 const [book_id, setbook_id] = useState()
 const [book_name, setbook_name] = useState()
 const [price, setprice] = useState()
 const [address, setaddress] = useState()
   
    const navigate = useNavigate()

    useEffect(()=>{
      axios.get(`http://localhost:8000/getOrders/${id}`)

      .then(result => {console.log(result)
       setbook_id(result.data.book_id) 
       setbook_name(result.data.book_name) 
       setprice(result.data.price)  
       setaddress(result.data.address)  
      })
      
      .catch(err => console.log(err))
     
   },[])

   const handleSubmit = (e) => {
    e.preventDefault()
    axios.post('http://localhost:8000/order',{ book_id, book_name, price, address })
    .then(result => {console.log(result);
      alert("order Succeessfully...");
       
        navigate('/hero');
    })
    .catch(err=> console.log(err))
   }



  return (
    <div className="min-h-screen bg-gray-50 flex flex-col justify-center py-12 sm:px-6 lg:px-8">
      <div className="sm:mx-auto sm:w-full sm:max-w-md">
        <img
          className="mx-auto h-10 w-auto"
          src="https://www.svgrepo.com/show/301692/login.svg"
          alt="Workflow"
        />
        <h2 className="mt-6 text-center text-3xl font-extrabold text-gray-900">
          Order
        </h2>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
        <div className="bg-white py-8 px-4 shadow sm:rounded-lg sm:px-10">
          <form onSubmit={handleSubmit}>
            {/* book id Field */}
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-gray-700">
                book_id
              </label>
              <input
                id="name"
                name="name"
                type="text"
                placeholder="John Doe"
                value= {book_id}  onChange={(e) => setbook_id(e.target.value)}
              
                className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md"
                required
              />
            </div>

            {/* bookname Field */}
            <div className="mt-4">
              <label htmlFor="username" className="block text-sm font-medium text-gray-700">
                book_name
              </label>
              <input
                id="username"
                name="username"
                type="text"
                placeholder="john_doe"
                value= {book_name}  onChange={(e) => setbook_name(e.target.value)}
                className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md"
                required
              />
            </div>

            {/* prise Field */}
            <div className="mt-4">
              <label htmlFor="email" className="block text-sm font-medium text-gray-700">
                price
              </label>
              <input
                id="email"
                name="email"
                type="text"
                placeholder="user@example.com"
                value= {price}  onChange={(e) => setprice(e.target.value)}
                className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md"
                required
              />
            </div>

            <div className="mt-4">
              <label htmlFor="email" className="block text-sm font-medium text-gray-700">
                Address
              </label>
              <input
                id="address"
                name="email"
                type="text"
                placeholder="enter address"
                value= {address}  onChange={(e) => setaddress(e.target.value)}
                className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md"
                required
              />
            </div>

        
          

            {/* Submit Button */}
            <div className="mt-6">
              <button
                type="submit"
                className="w-full py-2 px-4 text-sm font-medium text-white bg-blue-600 hover:bg-blue-500 rounded-md"
              >
                Submit  
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

export default OrderUpdate;
