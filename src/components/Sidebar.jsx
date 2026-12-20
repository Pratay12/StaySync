import {NavLink} from 'react-router'
import './Sidebar.css'
import { useContext } from "react"
import AuthContext from "../context/AuthContext"
import { useNavigate } from "react-router"
function Sidebar() {
    const { setIsLoggedIn } = useContext(AuthContext)
    const navigate = useNavigate()

    function handleLogout() {
    setIsLoggedIn(false)
    navigate("/login")
}
    return (
        <div className="sidebar">
            <h2>StaySync</h2>

            <ul>
                <li><NavLink to="/">Dashboard</NavLink></li>
                <li><NavLink to="/tenants">Tenants</NavLink></li>
                <li><NavLink to="/room">Rooms</NavLink></li>
                <li><NavLink to="/rent">Rent</NavLink></li>
                <li><NavLink to="/complaint">Complaints</NavLink></li>
                <li onClick={handleLogout}>Logout</li>
            </ul>
        </div>
    )
}

export default Sidebar