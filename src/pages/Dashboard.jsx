import DashboardCard from '../components/DashboardCard'
import ComplaintContext from '../context/ComplaintContext'
import './Dashboard.css'
import { useContext } from "react";
function Dashboard() {

     const { complaints } = useContext(ComplaintContext)

    const tenants = JSON.parse(
        localStorage.getItem("tenants") || "[]"
    )

    const rooms = JSON.parse(
        localStorage.getItem("rooms") || "[]"
    )

   

    const payments = JSON.parse(
        localStorage.getItem("payments") || "{}"
    )

    const month = new Date().toISOString().slice(0,7)

    const totalRent = tenants.reduce((sum,tenant)=>
    sum + Number(tenant.rent),0
)

    const collectedRent = tenants
    .filter((tenant) => 
        payments[tenant.id + "-" + month] === "paid"
)
.reduce((sum,tenant)=>
      sum + Number(tenant.rent),0
)

const pendingRent = totalRent - collectedRent

    const totalTenants = tenants.length
    const totalRooms = rooms.length

    const availableRooms = rooms.filter((room)=>{

        const occupiedBeds = tenants.filter((tenant)=>
        tenant.room === room.roomNumber).length

        return occupiedBeds < Number(room.capacity)
    }).length

    const pendingComplaints = complaints.filter((item)=>
    item.status.toLowerCase() === "pending").length

    const cardData = [
    { id: 1, title: "Total Tenants", value: totalTenants },
    { id: 2, title: "Total Rooms", value: totalRooms },
    {id: 3, title: "Available Rooms", value:availableRooms},
    { id: 4, title: "Rent Collected", value: `₹${collectedRent}` },
    { id: 5, title: "Pending Rent", value: `₹${pendingRent}` },
    {id: 6, title: "Pending complaints", value:pendingComplaints}
]
    return (
        <div className="dashboard">
            <h1>Dashboard</h1>
            <p>Welcome, PG Owner!</p>

            <div className="dashboard-cards">
            {cardData.map((card) => (
                <DashboardCard
                key={card.id}
                title={card.title}
                value={card.value}
                />
            ))}
        </div>
        </div>
    )
}

export default Dashboard