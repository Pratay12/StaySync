import { useState } from "react"

function Rent() {
    const [payments,setpayments] = useState({})

    function handelPayment(id){
        setpayments({
            ...payments,
            [id]:"paid"
        }

        )
    }

    const tenants = JSON.parse(
        localStorage.getItem("tenants") || "[]"
    )

    const totalRent = tenants.reduce((sum,tenant)=> {
        return sum + Number(tenant.rent)
    },0)

    const collectedRent = tenants
    .filter((tenant)=>payments[tenant.id] === "paid")
    .reduce((sum,tenant)=>{
        return sum + Number(tenant.rent)
    },0)
    const pendingRent = totalRent - collectedRent
    return (
        <div className="rent-page">
            <h1>Rent Management</h1>

            <p>Total Expected Rent: ₹{totalRent}</p>
            <p>Collected Rent: ₹{collectedRent}</p>
            <p>Pending Rent: ₹{pendingRent}</p>


            <table>
                <thead>
                   <tr>
                    <th>Name</th>
                    <th>Room</th>
                    <th>Rent</th>
                    <th>Status</th>
                    <th>Action</th>
                   </tr>
                </thead>

                <tbody>
                    {tenants.map((tenant)=>(
                        <tr key={tenant.id}>
                            <td>{tenant.name}</td>
                            <td>{tenant.room}</td>
                            <td>{tenant.rent}</td>
                            <td>
                                {payments[tenant.id] || "pending"}
                            </td>
                            <td>
                                <button onClick={()=>handelPayment(tenant.id)}>Mark paid</button>
                            </td>
                        </tr>

                    ))}
                </tbody>
            </table>
        </div>
    )
}

export default Rent