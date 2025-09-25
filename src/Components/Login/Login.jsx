



import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { login } from "../../redux/authSlice";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const [username, setUsername] = useState("");
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (username.trim()) {
      dispatch(login({ username })); 
      navigate("/"); 
    }
  };

  return (
    <div style={{ marginTop: "80px", backgroundColor: "white", height: "680px", textAlign: "center", paddingTop: "50px" }}>
      <h2>Login</h2>
      <form onSubmit={handleSubmit}>
        


<input
  type="text"
  placeholder="Enter username"
  value={username}
  onChange={(e) => setUsername(e.target.value)}
  required
  style={{
    width: "400px",      
    padding: "10px",
    borderRadius: "8px", 
    border: "1px solid lightgrey",
    outline: "none"
  }}
/>



        <button type="submit" style={{ marginLeft: "10px"  ,padding: "10px",     
        width:"100px",
    borderRadius: "8px", 
    border: "1px solid lightgrey",
    outline: "none"}}>Login</button>
      </form>
    </div>
  );
}

