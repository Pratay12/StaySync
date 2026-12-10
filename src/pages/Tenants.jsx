import { useState } from "react"
import './Tenants.css'

function Tenants() {

    const [name,setname] = useState('')
    const [phone,setphone] = useState('')
    const [email,setemail] = useState('')
    const [room, setRoom] = useState('')
    const [rent, setRent] = useState('')
    const [tenants,setTenant] = useState([])
    const [editId, setEditId] = useState(null)
    const [search,setsearch] = useState('')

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
            return
        }
    

    const newtenant = {
        id:Date.now(),
        name:name,
        phone:phone,
        email:email,
        room:room,
        rent:rent
    }
    if(editId === null){
        setTenant([...tenants,newtenant])
    }else{
        const updatedtenants = tenants.map((tenant)=>
      ( tenant.id === editId ?
    {...newtenant,id:editId} : tenant ))
    setTenant(updatedtenants)
    setEditId(null)
    }

    setname('')
    setphone('')
    setemail('')
    setRoom('')
    setRent('')
}

function handelDelete(id){
    const deleteconfirm = window.confirm(
        "Are you sure for delete?"
    )
    if(deleteconfirm === false){
        return
    }

    const updatedTenants = tenants.filter(
        (tenant)=>tenant.id !== id
    )
    setTenant(updatedTenants)
}

function handelEdit(tenant) {
    setEditId(tenant.id)
    setname(tenant.name)
    setphone(tenant.phone)
    setemail(tenant.email)
    setRoom(tenant.room)
    setRent(tenant.rent)
}
const searchtenant = tenants.filter((tenant)=>
    tenant.name.toLowerCase().includes(search.toLowerCase()) ||
    tenant.room.toLowerCase().includes(search.toLowerCase())
)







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
             type="number"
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

             

             <button type="submit"> {editId === null ?"Add Tenant" : "update Tenant"}</button>
             </form>

             <h2>Registered Tenants</h2>
             <input 
                type="text"
                placeholder="Search Tenants"
                value={search}
                onChange={(e)=>setsearch(e.target.value)}
             />
             <table className="tenant-table">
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
                        {searchtenant.map((tenant)=>(
                            <tr key={tenant.id}>
                                <td>{tenant.name}</td>
                                <td>{tenant.phone}</td>
                                <td>{tenant.email}</td>
                                <td>{tenant.room}</td>
                                <td>{tenant.rent}</td>
                                <td>
                                    <button onClick ={ ()=>handelDelete(tenant.id)}>Delete</button>
                                
                                
                                    <button onClick={()=>handelEdit(tenant)}>Edit</button>
                                </td>
                            </tr>

                        ))}
                    </tbody>
                
             </table>



        </div>
    )
}


export default Tenants