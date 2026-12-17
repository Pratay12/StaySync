import {useState,useEffect} from "react"
import "./Rooms.css"




function Rooms() {
    const[roomNumber,setroomNumber] = useState('')
    const[capacity,setcapasity] = useState('')
    const[rent,setrent] = useState('')
    const[rooms,setRooms] = useState(()=>{
        const saveRooms = localStorage.getItem("rooms")
        if(saveRooms){
            return JSON.parse(saveRooms)
        }else{
            return[]
        }
    })

    useEffect(()=>{
        localStorage.setItem("rooms",JSON.stringify(rooms))
    },[rooms])
    const[editId,setEditId] = useState(null)
    const [search, setSearch] = useState('')

    const tenants = JSON.parse(
        localStorage.getItem("tenants") || "[]"
    )

    function handelSubmit(e) {
    e.preventDefault()
    if (roomNumber.trim() === '' || capacity === '' || rent === '') {
    alert("Please fill all fields")
    return
}
if (Number(capacity) <= 0 || !Number.isInteger(Number(capacity))) {
    alert("Please enter a valid room capacity")
    return
}
if (Number(rent) <= 0) {
    alert("Please enter a valid rent amount")
    return
}
const duplicateRoom = rooms.some((room) =>
    room.roomNumber.toLowerCase() === roomNumber.trim().toLowerCase()
&& room.id !== editId
)

if (duplicateRoom) {
    alert("Room number already exists")
    return
}


    const newroom = {
        id: Date.now(),
        roomNumber: roomNumber,
        capacity: capacity,
        rent: rent
    }
    if(editId === null){
    setRooms([...rooms, newroom])
    }else{
       const updatedRooms = rooms.map((room) =>
    room.id === editId ? {...newroom,id:editId}
    :room) 

    setRooms(updatedRooms)
    setEditId(null)
    }

    setroomNumber('')
    setcapasity('')
    setrent('')
}
function handelDelete(id) {

    const selectedRoom = rooms.find((r)=>r.id === id)

    if(getOccupiedBeds(selectedRoom.roomNumber) > 0){
        alert("Cannot delete an occupied room")
    }

    const deleteconfirm = window.confirm(
        "Are you sure you want to delete this room?"
    )

    if (deleteconfirm === false) {
        return
    }

    const updatedRooms = rooms.filter((roomk) =>
        roomk.id !== id
    )

    setRooms(updatedRooms)
}

function handelupdate(room){
    setEditId(room.id)
    setroomNumber(room.roomNumber)
    setcapasity(room.capacity)
    setrent(room.rent) 
}

const getOccupiedBeds=(roomNumber)=>{
    const occupiedTenants = tenants.filter((tenant)=>
    tenant.room === roomNumber
)
return occupiedTenants.length
}
function getAvailableBeds(room){
    return Number(room.capacity) - getOccupiedBeds(room.roomNumber)
}

function statusRoom(room){
    const occupied = getOccupiedBeds(room.roomNumber)

    if(occupied === 0){
        return "Available"
    }else if(occupied >= Number(room.capacity)){
        return "Fully Occupied"
    }else{
        return "partially Occupied"

    }
}
const searchRooms = rooms.filter((room) =>
    room.roomNumber.toLowerCase().includes(search.toLowerCase())
)


    return (
        <div className="rooms-page" >
            <h1>Room Management</h1>
            <h2>Manage your PG rooms</h2>
            <form className="room-form" onSubmit={handelSubmit}>
                <input 
                type="text"
                placeholder="Enter room number"
                value={roomNumber}
                onChange={(e) =>setroomNumber(e.target.value)}
                />

                <input
                type="number"
                placeholder="Enter room capacity"
                value={capacity}
                onChange={(e)=> setcapasity(e.target.value)}
                />

                <input
                type="number"
                placeholder="Enter monthly rent"
                value={rent}
                onChange={(e)=>setrent(e.target.value)}
                />
                <input
    className="room-search"
    type="text"
    placeholder="Search by room number"
    value={search}
    onChange={(e) => setSearch(e.target.value)}
/>

                <button type="submit">{editId === null ?"Add Room" : "update room"}</button> 
            </form>

            <h2>Registerd Rooms</h2>

            <p>Total Rooms: {rooms.length}</p>

            <table className="room-table">
                <thead>
                    <tr>
                        <th>Room Number</th>
                        <th>Capacity</th>
                        <th>Monthly Rent</th>
                        <th>Action</th>
                        <th>Occupied Beds</th>
                        <th>Available Beds</th>
                        <th>Status</th>
                    </tr>
                </thead>

                <tbody>
                    {searchRooms.map((room) =>(
                        <tr key={room.id}>
                            <td>{room.roomNumber}</td>
                            <td>{room.capacity}</td>
                            <td>{room.rent}</td>
                            <td>
                                <button className="delete-btn" onClick={()=>handelDelete(room.id)}>Delete</button>
                                <button  className="edit-btn"  onClick={()=>handelupdate(room)}>Edit</button>
                            </td>
                            <td>{getOccupiedBeds(room.roomNumber)}</td>
                            <td>{getAvailableBeds(room)}</td>
                            <td>{statusRoom(room)}</td>
                        </tr>
                    ))}
                    
                </tbody>
            </table>
        </div>
    )
}

export default Rooms