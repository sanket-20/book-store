import React from 'react'





 import { Route, Router, Routes } from 'react-router-dom'
import Loginpage from './pages/Loginpage'
import Homepage1 from './pages/Homepage1'

import Contactpage from './pages/Contactpage'
import Registerpage from './pages/Registerpage'
import Servicespage from './pages/Servicespage'
import Aboutpage from './pages/Aboutpage'
import Userpage from './pages/Userpage'
import Userloginpage from './pages/Userloginpage'
import UserUpdate from './components/UserUpdate'
import Dashbord from './components/Dashbord'
import Adminloginpage from './pages/Adminloginpage'
import AdminRegister from './components/Adminregister'
import Heropage from './pages/Heropage'
import MessageUser from './components/MessageUser'
import Order from './components/Order'
import Vieworder from './components/Vieworder'
import Servicenew from './components/Servicenew'





function App() {

  return (
    <>
    
     
       
      <Routes>
        <Route path='/' element={<Homepage1/>}></Route>
        <Route path='/Loginpage' element={<Loginpage/>}></Route>
        <Route path='/Contact' element={<Contactpage/>}></Route>
        <Route path='/register' element={<Registerpage/>}></Route>
        <Route path='/Services' element={<Servicespage/>}></Route>
        <Route path='/About' element={<Aboutpage/>}></Route>
        <Route path='/User' element={<Userpage/>}></Route>
        <Route path='/Userlogin' element={<Userloginpage/>}></Route>
        <Route path='/update/:id' element={<UserUpdate/>}></Route>
        <Route path='/dashbord' element={<Dashbord/>}></Route>
        <Route path='/adminlogin' element={<Adminloginpage/>}></Route>
        <Route path='/adminregister' element={<AdminRegister/>}></Route>
        <Route path='/hero' element={<Heropage/>}></Route>
        <Route path='/message' element={<MessageUser/>}></Route>
        <Route path='/order/:id' element={<Order/>}></Route>
        <Route path='/vieworder' element={<Vieworder/>}></Route>
        <Route path='/servicenew' element={<Servicenew/>}></Route>

      </Routes>
     
    </>
    
  )
}

export default App
