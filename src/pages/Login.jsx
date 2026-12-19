import {useState} from "react"

function Login(){
    const[formdata,setformdata] = useState({
        email : "",
        password : ""
    })

    function handleChange(e){
        setformdata({
            ...formdata,
            [e.target.name] : e.target.value
        })
    }

    return (

         <div className="login-page">

            <h1>StaySync Login</h1>

            <form className="login-form">

                <input
                    type="email"
                    name="email"
                    placeholder="Enter email"
                    value={formData.email}
                    onChange={handleChange}
                />

                <input
                    type="password"
                    name="password"
                    placeholder="Enter password"
                    value={formData.password}
                    onChange={handleChange}
                />

                <button type="submit">Login</button>

            </form>
        </div>
    )

    
}

export default Login