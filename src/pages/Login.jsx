import {useState,useContext} from "react"
import "./Login.css"
import AuthContext from "../context/AuthContext"
import { useNavigate } from "react-router"

function Login(){

    const { setIsLoggedIn } = useContext(AuthContext)
    const navigate = useNavigate()

    const [showPassword, setShowPassword] = useState(false)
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


    function handelSubmit(e){
        e.preventDefault()

        if(formdata.email.trim() === "" ||
           formdata.password.trim() === ""){
            alert("please fill all fields")
            return
           }
          if(formdata.email === "pratay@gmail.com" &&
             formdata.password === "1234"
          ){
            setIsLoggedIn(true)
            navigate("/")
          }else{
            alert("Invaild email or password")
          }
    }

    return (

         <div className="login-page">

            <h1>StaySync Login</h1>

            <form className="login-form" onSubmit={handelSubmit}>

                <input
                    type="email"
                    name="email"
                    placeholder="Enter email"
                    value={formdata.email}
                    onChange={handleChange}
                />

                <input
                    type={showPassword ? "text" : "password"}
                    name="password"
                    placeholder="Enter password"
                    value={formdata.password}
                    onChange={handleChange}
                />

                <button
                      type="button"
                       onClick={() => setShowPassword(!showPassword)}
                   >
                     {showPassword ? "Hide" : "Show"}
                       </button>
                

                <button type="submit">Login</button>

            </form>
        </div>
    )

    
}

export default Login