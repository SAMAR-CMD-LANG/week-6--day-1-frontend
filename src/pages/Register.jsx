import React,{useState} from "react";
import {useNavigate,Link} from "react-router-dom";
function Register(){
    const[form,setForm]=useState({name:"",email:"",password:""});
    const [error,setError]=useState(null);
    const[success,setSuccess]=useState(null);
    const navigate=useNavigate();
    const handleRegister=async(e)=>{
        e.preventDefault();
        setError(null);
        setSuccess(null);
        try{
            const res=await fetch("http://localhost:3000/auth/register",{
                method:"POST",
                headers:{"Content-Type":"application/json"},
                body:JSON.stringify(form),
            });
            const data=await res.json();
            if(!res.ok){
                throw new Error(data.message || "Registration failed");
            }
            setSuccess("Registration successful! You can now login.");
            setTimeout(()=>{
                navigate("/");

            },1500);
        }
        catch(err){
            setError(err.message);
        }
    };
    const handleChange=(e)=>{
        setForm({...form,[e.target.name]:e.target.value});
    };
    return(
        <div>
            <h2>Register</h2>
            <form onSubmit={handleRegister}>
                <input type="text" placeholder="Name.." value={form.name} onChange={handleChange} />
                <input type="email" placeholder="email.." value={form.email} onChange={handleChange} />
                <input type="password" placeholder="password.." value={form.password} onChange={handleChange} />
                 <button type="submit">Register</button>
            </form>
            {error && <p style={{ color: "red" }}>{error}</p>}
      {success && <p style={{ color: "green" }}>{success}</p>}
      <p>
        Already have an account? <Link to="/">Login</Link>
      </p>
        </div>
    )

}
export default Register;