



import React, { useEffect } from "react";
import './Navbar.css';
import flipslogo from '../Images/flipslogo.svg';
import loginIcon from '../Images/login.webp';
import cart from '../Images/cart.jpg';
import seller from '../Images/seller.webp';
import dots from '../Images/dots.jpg';
import { NavLink, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { logout, loadUser } from '../redux/authSlice';

export default function Navbar() {
  const { user } = useSelector((state) => state.auth);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  
  useEffect(() => {
  dispatch(loadUser());
}, [dispatch]);


  const handleAuth = () => {
    if (user) {
      dispatch(logout());
      navigate("/login"); 
    } else {
      navigate("/login"); 
    }
  };

  return (
    <header className="header">
      <div className="logo">
         <img src={flipslogo} alt="logo" width="200px" height="85px" style={{ position: "relative", right: "70px" }} />

      </div>

      <div className="icons">

       
 <NavLink to="/" style={{ color: "black", textDecoration: "none", fontSize: "large", marginRight: "20px", position: "relative", right: "100px" }}>Home</NavLink>
 <NavLink to="/productlist" style={{ color: "black", textDecoration: "none", fontSize: "large", marginRight: "20px", position: "relative", right: "80px" }}>Productlist</NavLink>
<NavLink to="/aboutus" style={{ color: "black", textDecoration: "none", fontSize: "large", marginRight: "20px", position: "relative", right: "70px" }}>Aboutus</NavLink>
<NavLink to="/contactus" style={{ color: "black", textDecoration: "none", fontSize: "large", marginRight: "20px", position: "relative", right: "60px" }}>Contactus</NavLink>


       

        <input type="text" className="searchbar" placeholder="SEARCH FOR PRODUCTS, BRANDS AND MORE" />

        <img src={loginIcon} alt="login" width="30px" />
        <button onClick={handleAuth} style={{ background: "none", border: "none", fontSize: "large", cursor: "pointer", position: "relative", right: "10px" }}>
          {user ? "Logout" : "Login"}
        </button>




        <img src={cart} alt="cart" width="30px" style={{position:"relative", left:"10px"}}/>
        <NavLink to="/cart">Cart</NavLink>

        <img src={seller} alt="seller" width="30px" style={{position:"relative", left:"10px"}}/>
        <NavLink to="/seller">Become a Seller</NavLink>

        <img src={dots} alt="dot" width="30px" />
      </div>
    </header>
  );
}  