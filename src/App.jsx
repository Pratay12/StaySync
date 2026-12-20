import { Routes, Route } from 'react-router'
import Tenants from './pages/Tenants'
import Dashboard from './pages/Dashboard'
import Rooms from './pages/Rooms'
import Rent from './pages/Rent'
import Complaints from './pages/Complaints'
import Sidebar from "./components/Sidebar"
import Navbar from "./components/Navbar"
import './App.css'
import ComplaintContext from './context/ComplaintContext'
import useLocalStorage from "./hooks/useLocalStorage"
import Login from "./pages/Login"
import AuthContext from "./context/AuthContext"
import { useState } from "react"
import ProtectedRoute from './components/ProtectedRoute'




function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false)

  const [complaints,setcomplaints] = useLocalStorage("complaints",[])
  return (
    <AuthContext.Provider value={{ isLoggedIn, setIsLoggedIn }}>
    <ComplaintContext.Provider value={{ complaints, setcomplaints }}>

    <div className='layout'>
     <Sidebar/>
     <div className='main-content'>
     <Navbar/>
     <Routes>
    <Route path="/" element={  <ProtectedRoute><Dashboard/></ProtectedRoute>} />
    <Route path="/tenants" element={<Tenants />} />
    <Route path="/room" element={<Rooms />} />
    <Route path="/rent" element={<Rent />} />
    <Route path="/complaint" element={<Complaints/> }/>
    <Route path="/login" element={<Login />} />
    
</Routes>
    </div>
    </div>
    </ComplaintContext.Provider>
     </AuthContext.Provider>
  )
}

export default App