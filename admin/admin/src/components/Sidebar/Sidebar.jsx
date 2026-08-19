import React from 'react'
import './Sidebar.css'
import { assets } from '../../assets/assets'
import { NavLink } from 'react-router-dom'

const Sidebar = () => {


    const logout=()=>{
         window.location.href = 'http://localhost:5173/'
      }
    return (
        <div className='sidebar'>
            <div className="sidebar-options">
                <NavLink to='/add' className="sidebar-option">
                    <img src={assets.add_icon} alt="" />
                    <p>Add Items</p>
                </NavLink>
                <NavLink to='/list' className="sidebar-option">
                    {/* <img src={assets.order_icon} alt="" /> */}
                    <i style={{fontSize:"22px"}} class="fa-solid fa-list"></i>
                    <p>List Items</p>
                </NavLink>
                {/* <NavLink to='/orders' className="sidebar-option">
                    <img src={assets.order_icon} alt="" />
                    <p>Orders</p>
                </NavLink> */}
                <div className="sidebar-option" onClick={logout}>
                    {/* <img src={assets.order_icon} alt="" /> */}
                    <i style={{fontSize:"22px"}} className="fa-solid fa-right-from-bracket"></i>
                    <p >logout</p>
                </div>
            </div>
        </div>
    )
}

export default Sidebar