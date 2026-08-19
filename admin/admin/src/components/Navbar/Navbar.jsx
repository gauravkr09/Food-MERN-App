import React from 'react'
import './Navbar.css'
import { assets } from '../../assets/assets'
import { useNavigate } from 'react-router-dom'

const Navbar = () => {

    
    
  const logout=()=>{
    localStorage.removeItem("token");
     window.location.href = 'http://localhost:5173/'
  }
    return (
        <div className='navbar nav shadow-lg '>
            <img className='logo' src={assets.logo} alt="" />
            <p>Admin</p>
            <img className='profile' src={assets.profile_image} alt="" />
            
        </div>
    )
}

export default Navbar