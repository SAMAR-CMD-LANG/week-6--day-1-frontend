import React,{use, useState} from "react";
import {useNavigate,Link} from "react-router-dom";
function Login(){
    const[form,setForm]=useState({email:"",password:""});
    const [error,setError]=useState(null);
    const navigate=useNavigate();

    const handleLogin=async(e)=>{
        e.preventDefault();
        setError(null);
        try{
            const res=await fetch("http://localhost:3000/auth/login",{
                method:"POST",
                headers:{"Content-Type":"application/json"},
                body:JSON.stringify(form),
            })
            if(!res.ok){
                throw new Error("Login failed");
            }
            const data=await res.json();
            localStorage.setItem("token",data.token);
            navigate("/posts");
        }
        catch(err){
            setError(err.message);
        }
    };
    function handleChange(e){
        setForm({...form,[e.target.name]:e.target.value});
    };
    return(
        <div>
            <h2>login</h2>
            <form onSubmit={handleLogin}>
                <input type="email" value={form.email} placeholder="email.." name="email" onChange={handleChange} />
                <input type="password" value={form.password} placeholder="password.." name="password" onChange={handleChange} />
                <button type="submit">Submit</button>
            </form>
            {error && <p style={{color:"red"}}>{error}</p>}
            <p>
                Dont have an account? <Link to="/register">Register</Link>
            </p>
        </div>
    );
}
export default Login;