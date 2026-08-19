import React, { useCallback, useContext, useEffect, useState } from 'react';
import './Login.css';
import { assets } from '../../assets/assets';
import { StoreContext } from '../../context/StoreContext';
import axios from 'axios';
import { jwtDecode } from 'jwt-decode';

function Login({ setShowLogin }) {
  const { Url, setToken } = useContext(StoreContext);

  const [currState, setCurrState] = useState("Login");
  const [data, setData] = useState({
    name: '',
    email: '',
    password: '',
  });
  
  const [errors, setErrors] = useState({});

  // Regex pattern for strict email validation
  const emailPattern = /^[a-zA-Z0-9._%+-]{3,}@[a-zA-Z]{3,}\.[a-zA-Z]{3,}$/;

  const onChangeHandler = (event) => {
    const name = event.target.name;
    const value = event.target.value;
    setData(data => ({ ...data, [name]: value }));
  };

  const validateForm = () => {
    const newErrors = {};

    // Email validation
    if (!emailPattern.test(data.email)) {
      newErrors.email = 'Invalid email format. Must be like "abc@abcde.asdf".';
    }

    // Set errors if any
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const onLogin = async (event) => {
    event.preventDefault();

    // Validate form
    if (!validateForm()) {
      return; // Stop the form submission if validation fails
    }

    let newUrl = Url;
    if (currState === "Login") {
      newUrl += "/user/userlogin";
    } else {
      newUrl += "/user/userregister";
    }
    
    try {
      const response = await axios.post(newUrl, data);
      
      if (response.data.success) {
        console.log(response.data);

        setToken(response.data.token);
        localStorage.setItem("token", response.data.token);

        const token = response.data.token;
        const decoded = jwtDecode(token);
        
        if (decoded.user.role === "admin") {
          window.location.href = 'http://localhost:3000/';
        }

        setShowLogin(false);
      } else {
        alert(response.data.message);
      }
    } catch (error) {
      console.error("An error occurred during login:", error);
      alert("An error occurred during login.");
    }
  };

  return (
    <>
      <div className='login'>
        <form onSubmit={onLogin} className='login-popup-container'>
          <div className='login-popup-title'>
            <h2>{currState}</h2>
            <img onClick={() => setShowLogin(false)} src={assets.cross_icon} alt="" />
          </div>
          <div className='login-popup-inputs'>
            {currState === "Sign Up" && (
              <>
                <input
                  name="name"
                  type="text"
                  placeholder='Your name'
                  onChange={onChangeHandler}
                  value={data.name}
                  required
                />
                {errors.name && <p className="error">{errors.name}</p>}
              </>
            )}
            <input
              type="email"
              name="email"
              placeholder='Your email'
              value={data.email}
              onChange={onChangeHandler}
              required
            />
            {errors.email && <p className="error">{errors.email}</p>}
            <input
              type="password"
              name="password"
              placeholder='Password'
              value={data.password}
              onChange={onChangeHandler}
              required
            />
            {errors.password && <p className="error">{errors.password}</p>}
          </div>
          <button className='text-black' type="submit">
            {currState === "Sign Up" ? "Create account" : "Login"}
          </button>
          <div className="login-popup-condition">
            <input type="checkbox" required />
            <p>By continuing, I agree to the terms of use & privacy policy.</p>
          </div>
          {currState === "Login" ?
            <p>Create a new account? <span onClick={() => setCurrState("Sign Up")}>Click here</span></p> :
            <p>Already have an account? <span onClick={() => setCurrState("Login")}>Login here</span></p>
          }
        </form>
      </div>
    </>
  );
}

export default Login;


