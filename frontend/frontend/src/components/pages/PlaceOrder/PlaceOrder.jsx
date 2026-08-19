

import React, { useContext, useState } from 'react'
import './PlaceOrder.css'
import { StoreContext } from '../../../context/StoreContext'

import { useNavigate } from 'react-router-dom'
import Ploader from '../../loader place/Placeloader'
// import Loader from '../../Loader/Loader';



function PlaceOrder() {
  const { getTotalCartAmount, token, food_list, cartItems, url } = useContext(StoreContext);

  const [data, setData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    street: "",
    city: "",
    state: "",
    zipcode: "",
    country: "",
    phone: ""
  });

  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);  // loading = true


  // Regex pattern for strict email validation
  const emailPattern = /^[a-zA-Z0-9._%+-]{3,}@[a-zA-Z]{3,}\.[a-zA-Z]{3,}$/;

  const navigate = useNavigate();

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

    // Validate other fields if needed
    if (!data.firstName || !data.lastName || !data.city || !data.country || !data.email || !data.street || !data.zipcode || !data.phone) {
      newErrors.general = 'All fields are required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const placeOrder = async (event) => {
    event.preventDefault();
    if (!validateForm()) {
      return; // Stop the form submission if validation fails
    }

    let orderItems = [];
    food_list.map((item) => {
      if (cartItems[item._id] > 0) {
        let itemInfo = item;
        itemInfo["quantity"] = cartItems[item._id];
        orderItems.push(itemInfo);
      }
    });

  };





  function routToModal() {
        navigate('/model');
  }

  function waitPlease(){

    if (!validateForm()) {
      alert("Please fill out all required fields correctly.");
    } else {
    setLoading( true ); // Set loading to false after 6 seconds  
    const timer = setTimeout(() => {  
    setLoading( false ); // Set loading to false after 6 seconds  
      routToModal()
  }, 3000);  

  // Cleanup the timer when the component unmounts  
  return () => clearTimeout(timer);

}
  }

  return (

    loading ? (  
      // <Loader/>  
      <Ploader/>
) : (
    <div className="app">
      <form onSubmit={placeOrder} className='place-order'>
        <div className="place-order-left">
          <p className='tittle'>Delivery Information</p>
          <div className="multi-fields">
            <input required name='firstName' onChange={onChangeHandler} value={data.firstName} type="text" placeholder='First name' />
            <input required name='lastName' onChange={onChangeHandler} value={data.lastName} type="text" placeholder='Last name' />
          </div>
          <input
            required
            name='email'
            onChange={onChangeHandler}
            value={data.email}
            type="text"
            placeholder='Email address'
          />
          {errors.email && <p className="error">{errors.email}</p>}
          <input required name='street' onChange={onChangeHandler} value={data.street} type="text" placeholder='Street' />
          <div className="multi-fields">
            <input required name='city' onChange={onChangeHandler} value={data.city} type="text" placeholder='City' />
            <input required name='state' onChange={onChangeHandler} value={data.state} type="text" placeholder='State' />
          </div>
          <div className="multi-fields">
            <input required name='zipcode' onChange={onChangeHandler} value={data.zipcode} type="text" placeholder='Zip code' />
            <input required name='country' onChange={onChangeHandler} value={data.country} type="text" placeholder='Country' />
          </div>
          <input required name='phone' onChange={onChangeHandler} value={data.phone} type="text" placeholder='Phone' />
        </div>
        <div className="place-order-right">
          <div className="cart-total">
            <h2>Cart Total</h2>
            <div>
              <div className="cart-total-details">
                <p>Subtotal</p>
                <p>₹{getTotalCartAmount()}</p>
              </div>
              <hr />
              <div className="cart-total-details">
                <p>Delivery Fee</p>
                <p>{getTotalCartAmount() === 0 ? 0 : 69}</p>
              </div>
              <hr />
              <div className="cart-total-details">
                <p>Total</p>
                <p>₹{getTotalCartAmount() === 0 ? 0 : getTotalCartAmount() + 69}</p>
              </div>
              <hr />
            </div>
            <div className="cart-total-details rounded-lg">
              <p>Payment Mode</p>
              <select className='tomato text-dark' id='payment'>
                <option value="half"></option>
                <option value="half">Upi</option>
                <option value="full">Cash On Delivery</option>
              </select>
            </div>
            <hr />
            <div  onClick={waitPlease}>
              <button type='submit' className='text-dark' >PROCEED TO PAYMENT</button>
            </div>

          </div>
        </div>
      </form>
    </div>
  )
)
}

export default PlaceOrder;
