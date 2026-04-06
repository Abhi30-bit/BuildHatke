import React from 'react'
import Reg from './pages/Reg'
import { ToastContainer } from 'react-toastify'
import Login from './pages/Login'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import UserDash from './User/UserDash'
import ConReg from './Contractor/ConReg'
import ConDash from './Contractor/ConDash'
import ProjectReport from './Contractor/ProjectReport'
import Bidform from './User/Bidform'
import Bids from './Contractor/Bids'

function App() {
  return (
   <>
     <ToastContainer />
     
     <BrowserRouter>
       <Routes>
         <Route path="/" element={<Reg />} />
         <Route path="/login" element={<Login />} />
         <Route path="/udash" element={<UserDash />} >
   <Route path="bid/:id" element={<Bidform />} />     
         </Route>

         <Route path="/conreg" element={<ConReg />} />

         <Route path="/condash" element={<ConDash />} > 
          <Route path='projectreport' element={<ProjectReport/>}/>
          <Route path='bids' element={<Bids/>}/>
         </Route>
       </Routes>
     </BrowserRouter>
   </>
  )
}

export default App