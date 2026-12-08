import {NavLink} from 'react-router'
import './Sidebar.css'
function Sidebar() {
    return (
        <div className="sidebar">
            <h2>StaySync</h2>

            <ul>
                <li><NavLink to="/">Dashboard</NavLink></li>
                <li><NavLink to="/tenants">Tenants</NavLink></li>
                <li><NavLink to="/room">Rooms</NavLink></li>
                <li><NavLink to="/rent">Rent</NavLink></li>
                <li><NavLink to="/complaint">Complaints</NavLink></li>
                <li>Logout</li>
            </ul>
        </div>
    )
}

export default Sidebar