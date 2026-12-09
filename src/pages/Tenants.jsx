import { useState } from "react"
import './Tenants.css'

function Tenants() {

    const [name,setname] = useState('')
    const [phone,setphone] = useState('')
    const [email,setemail] = useState('')
    const [room, setRoom] = useState('')
    const [rent, setRent] = useState('')
    const [tenants,setTenant] = useState([])

    function handelSubmit(e) {
        e.preventDefault()

        if(name == '' || phone == ''|| email == ''||
            room == '' || rent == '' )
        {
            alert("Please fill all fields")
            return
        }

        if(phone.length !== 10 || isNaN(phone)){
            alert("Please enter a valid 10 digit phone number")
            return
        }

        if(Number(rent) <= 0){
            alert("Please enter a valid rent amount")
        }
    

    const newtenant = {
        id:Date.now(),
        name:name,
        phone:phone,
        email:email,
        room:room,
        rent:rent
    }
    setTenant([...tenants,newtenant])

    setname('')
    setphone('')
    setemail('')
    setRoom('')
    setRent('')
}

function handelDelete(id){
    const updatedTenants = tenants.filter(
        (tenant)=>tenant.id !== id
    )
    setTenant(updatedTenants)
}


    return (
        <div className="tenants-page">
            <h1>Tenant Management</h1>
            <h2>Manage your PG tenants</h2>

           <form className="tenant-form" onSubmit={handelSubmit}>
            <input 
            type='text'
            placeholder="Enter your text"
            value={name}
            onChange={(e)=> setname(e.target.value)}
            />
            <p>{name}</p>
            <input
            type="number"
            placeholder="Enter your phone number"
            value={phone}
            onChange={(e)=>setphone(e.target.value)}
            />
            <input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e)=>setemail(e.target.value)}
            />
            <input
             type="text"
             placeholder="Enter room number"
             value={room}
             onChange={(e) => setRoom(e.target.value)}
            />
            <input
             type="number"
             placeholder="Enter monthly rent"
             value={rent}
             onChange={(e) => setRent(e.target.value)}
             />

             

             <button type="submit">Add Tenant</button>
             </form>

             <h2>Registered Tenants</h2>
             <tabel className="tenant-table">
             <thead>
                
                    <tr>
                        <th>Name</th>
                        <th>Phone</th>
                        <th>Email</th>
                        <th>Room</th>
                        <th>Rent</th>
                        <th>Action</th>
                    </tr>
                    </thead>

                    <tbody>
                        {tenants.map((tenant)=>(
                            <tr key={tenant.id}>
                                <td>{tenant.name}</td>
                                <td>{tenant.phone}</td>
                                <td>{tenant.email}</td>
                                <td>{tenant.room}</td>
                                <td>{tenant.rent}</td>
                                <td>
                                    <button onClick ={ ()=>handelDelete(tenant.id)}>Delete</button>
                                </td>
                            </tr>

                        ))}
                    </tbody>
                
             </tabel>



        </div>
    )
}

export default Tenants