import { useState,useEffect } from "react"
import "./Rent.css"


function Rent() {
    const [payments,setpayments] = useState(()=>{
        const savePayments = localStorage.getItem("payments")

        if(savePayments && savePayments !== "undefined"){
            return JSON.parse(savePayments)
        }else{
            return {}
        }
    }
    )
    useEffect(()=>{
        localStorage.setItem("payments",JSON.stringify(payments))
    },[payments])
    const [month,setmonth] = useState("2026-12")

    function handelPayment(id){

        const paymentkey = id  + "-" + month
        setpayments({
            ...payments,
            [paymentkey]:"paid"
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
    .filter((tenant)=>payments[tenant.id + "-" + month] === "paid")
    .reduce((sum,tenant)=>{
        return sum + Number(tenant.rent)
    },0)
    const pendingRent = totalRent - collectedRent
    return (
        <div className="rent-page">
            <h1>Rent Management</h1>

            <input
                 type="month"
                 value={month}
                 onChange={(e) => setmonth(e.target.value)}/>

          <div className="rent-summary">
            <p>Total Expected Rent: ₹{totalRent}</p>
            <p>Collected Rent: ₹{collectedRent}</p>
            <p>Pending Rent: ₹{pendingRent}</p>
            </div>


            <table className="rent-table">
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
                                {payments[tenant.id + "-" + month] || "pending"}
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