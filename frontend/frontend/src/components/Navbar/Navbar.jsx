import React, { useContext, useState } from "react";
import { assets } from "../../assets/assets";
import './Navbar.css';
import { NavLink, useNavigate } from "react-router-dom";
import { StoreContext } from "../../context/StoreContext";
import { CgProfile } from "react-icons/cg";


export default function Navbar({ setShowLogin }) {
  const [menu, setMenu] = useState("home");

  const handleSignUpClick = (e) => {
    e.preventDefault(); // Prevent the default button behavior
    setShowLogin(true);
  };

  const { getTotalCartAmount, token, setToken } = useContext(StoreContext);
  const navigate = useNavigate

  const logout=()=>{
    localStorage.removeItem("token");
    setToken("");
    navigate("/")
  }




  return (
    <>
     






<nav className="navbar navbar-expand-lg   shadow-lg rounded-lg " id="nav" >
  <div className="container-fluid " id="nav">
  <NavLink to='/' className='text-decoration-none'>
              <span className="nav_logo fs-3 text-dark mx-3"    >Rasoii  </span>
            </NavLink>
       
          <span>
            <button
              className="navbar-toggler outline-none bg-white- mx-3"
              id="hh"
              type="button"
              data-bs-toggle="collapse"
              data-bs-target="#navbarSupportedContent"
              aria-controls="navbarSupportedContent"
              aria-expanded="false"
              aria-label="Toggle navigation"
            >
              <span>
                {/* <img id="toogle_img" src={assets.logo2} alt="" /> */}
                <i className="fa-solid fa-burger text-dark"   style={{color:"Black"}}  ></i>
              </span>
            </button>
          </span>

          <div className="collapse navbar-collapse" id="navbarSupportedContent">
            <ul className="navbar-nav mx-auto mb-2 mb-lg-0">
              <div className="mx-3">
                <NavLink
                  to='/'
                  onClick={() => setMenu("home")}
                  // className={`${menu === "home" ? "active" : ""} text-decoration-none`}
                  className='text-decoration-none text-dark  '
                >
                  Home
                </NavLink>
              </div>
              <div className="mx-3">
                <a
                  href="#explore-menu"
                  onClick={() => setMenu("menu")}
                  // className={`${menu === "menu" ? "active" : ""} text-decoration-none`}
                  className="text-decoration-none text-dark"
                >
                  Menu
                </a>
              </div>

              <div className="mx-3">
                <a
                  href="#app-download"
                  onClick={() => setMenu("Mobile-app")}
                  // className={`${menu === "Contact" ? "active" : ""} text-decoration-none`}
                  className="text-decoration-none text-dark"
                >
                  Mobile-app
                </a>
              </div>

              <div className="mx-3">
                <a
                  href="#footer"
                  onClick={() => setMenu("Contact")}
                  // className={`${menu === "Contact" ? "active" : ""} text-decoration-none`}
                  className="text-decoration-none text-dark"
                >
                  Contact US
                </a>
              </div>
            </ul>

            <form className="d-flex justify-content-end" role="search">
              {/* <i className="fa-solid fa-magnifying-glass  mx-3 mt-2"  style={{color:"black"}}></i> */}
              <div className="navbar-search-icon">
              {token &&(
                <NavLink to='/Cart' className="text-decoration-none">
                  <i className="fa-solid fa-cart-shopping  mx-3 mt-2" style={{color:"Black"}} ></i>
                </NavLink>
              )}
                <div className={getTotalCartAmount() === 0 ? "" : "dot"}></div>
              </div>
            
          {/* {!token? <i onClick={handleSignUpClick} class="fa-solid fa-right-to-bracket  mx-3 mt-2 " style={{color:"Black"}}  ></i>:
           <div  className="navbar-profile">
            <CgProfile className="mx-3" style={{fontSize:"25px", color:"black"}} />
            <ul className="nav-profile-dropdown"> */}
              {/* <li><img src={assets.bag_icon} alt="" /><li>Order</li></li> */}
              {/* <hr /> */}
              {/* <li onClick={logout} ><img src={assets.logout_icon} alt="" />Logout</li>
            </ul>

          </div> } */}

{!token? <i onClick={handleSignUpClick} style={{fontSize:"22px"}} className="fa-solid fa-user  mx-3 "></i>:
              
              <div  className="navbar-profile">
               {/* <CgProfile className="mx-3" style={{fontSize:"25px", color:"black"}} /> */}
               <img src={assets.profile_icon} style={{height:"30px"}} alt="" />
               <ul className="nav-profile-dropdown">
                 {/* <li><img src={assets.bag_icon} alt="" /><li>Order</li></li> */}
               
                 <li onClick={logout}><img src={assets.logout_icon} alt="" />Logout</li>
               </ul>
   
             </div>
           }
             

              
            </form>
          </div>
   
    
  </div>
</nav>
    </>
  );
}

