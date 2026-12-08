import DashboardCard from '../components/DashboardCard'
import './Dashboard.css'
function Dashboard() {

    const cardData = [
    { id: 1, title: "Total Tenants", value: 48 },
    { id: 2, title: "Available Rooms", value: 12 },
    { id: 3, title: "Rent Collected", value: "₹40,000" },
    { id: 4, title: "Pending Rent", value: "₹10,000" }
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