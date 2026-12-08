import { Routes, Route } from 'react-router'
import Tenants from './pages/Tenants'
import Dashboard from './pages/Dashboard'
import Rooms from './pages/Rooms'
import Rent from './pages/Rent'
import Complaints from './pages/Complaints'
import Sidebar from "./components/Sidebar"
import Navbar from "./components/Navbar"
import './App.css'


function App() {
  return (
    <div className='layout'>
     <Sidebar/>
     <div className='main-content'>
     <Navbar/>
     <Routes>
    <Route path="/" element={<Dashboard />} />
    <Route path="/tenants" element={<Tenants />} />
    <Route path="/room" element={<Rooms />} />
    <Route path="/rent" element={<Rent />} />
    <Route path="/complaint" element={<Complaints />} />
    
</Routes>
    </div>
    </div>
  )
}

export default App