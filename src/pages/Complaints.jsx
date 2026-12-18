import {useState,useEffect} from "react"
import "./Complaints.css"



function Complaints() {

    const [formdata,setformdata] = useState({
        room:"",
        complaint:"",
        priority:""
    })

    const[complaints,setcomplaints] = useState(()=>{
        const saveComplaints = localStorage.getItem("complaints")

        if(saveComplaints && saveComplaints !== undefined){
            return JSON.parse(saveComplaints)
        }else{
            return []
        }
    })

    useEffect(()=>{
        localStorage.setItem("complaints",JSON.stringify(complaints))
    },[complaints])

    function handleChange(e){
        setformdata({
            ...formdata,
            [e.target.name]:e.target.value
        })
    }

    function handelSubmit(e){
        e.preventDefault()

        if(formdata.room.trim() === "" ||
           formdata.complaint.trim() === "" ||
           formdata.priority.trim() === "" ){

            alert("please fill all fields")
            return
           }
           const newComplaint={
            id:Date.now(),
            ...formdata,
            status:"pending"
           }

           setcomplaints([...complaints,newComplaint])

           setformdata({
            room:"",
            complaint:"",
            priority:""
           })
    }

    function handleResolved(id){
        const updatedComplaints = complaints.map((item)=>
        item.id === id 
        ?{...item,status:"Resolved"}
        : item
    )
    setcomplaints(updatedComplaints)
    }

    return (
        <div className="complaints-page">
            <h1>Complaint Management</h1>


            <form onSubmit={handelSubmit}>
                <input 
                    type="text"
                    name="room"
                    placeholder="Enter room number"
                    value={formdata.room}
                    onChange={handleChange}
                    />

                    <textarea
                          name="complaint"
                          placeholder="Enter your complaint"
                          value={formdata.complaint}
                          onChange={handleChange}
                          />

                    <select 
                        name="priority"
                        value={formdata.priority}
                        onChange={handleChange}
                        >
                            <option value="">Select priority</option>
                            <option value ="Low">Low</option>
                            <option value="Medium">Medium</option>
                            <option value="High">High</option>
                        </select>

                        <button type="submit">Submit Complaint</button>
            </form>

            <h2>Registered Complaints</h2>
            <table className="complaint-table">
                <thead>
                    <tr>
                        <th>Room</th>
                        <th>Complaint</th>
                        <th>Priority</th>
                        <th>Status</th>
                        <th>Action</th>
                    </tr>
                </thead>

                <tbody>
                    {complaints.map((item)=>(
                        <tr key={item.id}>
                            <td>{item.room}</td>
                            <td>{item.complaint}</td>
                            <td>{item.priority}</td>
                            <td>{item.status}</td>
                            <td>
                                <button onClick={()=>handleResolved(item.id)}
                                        disabled={item.status === "Resolved"}>{item.status === "Resolved"?"Resolve":"Resolved"}</button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    )
}

export default Complaints