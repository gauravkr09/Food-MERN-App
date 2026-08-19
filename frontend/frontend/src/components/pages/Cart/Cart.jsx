

// import React, { useContext } from 'react';
// import './Cart.css';
// import { StoreContext } from '../../../context/StoreContext';
// import { useNavigate } from 'react-router-dom';

// function Cart() {
//   const { cartIems, food_list, removeFromCart, getTotalCartAmount } = useContext(StoreContext);

//   const navigate =useNavigate();

//   return (
// <>
// <div className="app">
//     <div className='cart'>
//       <div className='cart-items'>
//         <div className="cart-items-title">
//           <p>Items</p>
//           <p>Title</p>
//           <p>Price</p>
//           <p>Quantity</p>
//           <p>Total</p>
//           <p>Remove</p>
//         </div>
//         <br />
//         <hr />
//         {food_list && food_list.map((item) => {
//           if (cartIems && cartIems[item._id] > 0) {
//             return (
//               <div>
//               <div className='cart-items-item' key={item._id}>
//                 <img src={item.images && item?.images[0]}  alt={item.name} />
//                 <p>{item.name}</p>
//                 <p>₹{item?.price}</p>
//                 <p>{cartIems[item._id]}</p>
//                 <p>₹{item.price * cartIems[item._id]}</p>
//                 <p onClick={() => removeFromCart(item._id)}>x</p>
//               </div>
//               <hr />
//               </div>
              
//             )
//           }
//           return null;
//         })}
//       </div>
//       <div className="cart-buttom">
//         <div className="cart-total">
//           <h2>Cart Total</h2>
//           <div>
//             <div className="cart-total-details">
//               <p>Subtotal</p>
//               <p>₹{getTotalCartAmount()}</p>
//               </div>
//               <hr />
//             <div className="cart-total-details">
//               <p>Delivery Fee</p>
//               <p>{getTotalCartAmount()===0?0:69}</p>
//             </div>
//             <hr />
//             <div className="cart-total-details">
//               <p>Total</p>
//               <p>₹{getTotalCartAmount()===0?0:getTotalCartAmount()+69}</p>
//             </div>
//           </div>
//           <button onClick={()=>navigate('/order')} >PROCEED TO CHECKOUT</button>
//         </div>
//         <div className="cart-promocode">
//           <div>
//             <p>If you have a promo code, Enter it here</p>
//             <div className="cart-promocode-input">
//               <input type="text" placeholder='Enter Promo Code' />
//               <button>Submit</button>
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//     </div>
//     </>
//   );
// }

// export default Cart;




import React, { useContext } from 'react';
import './Cart.css';
import { StoreContext } from '../../../context/StoreContext';
import { useNavigate } from 'react-router-dom';

function Cart() {
  const { cartIems, food_list, removeFromCart, getTotalCartAmount } = useContext(StoreContext);

  const navigate = useNavigate();

  // Helper function to calculate subtotal
  const calculateSubtotal = () => {
    let subtotal = 0;
    food_list.forEach((item) => {
      if (cartIems[item._id] > 0) {
        subtotal += item.price * cartIems[item._id];
      }
    });
    return subtotal;
  };

  return (
    <>
      <div className="app">
        <div className="cart">
          <div className="cart-items">
            <div className="cart-items-title">
              <p>Items</p>
              <p>Title</p>
              <p>Price</p>
              <p>Quantity</p>
              <p>Total</p>
              <p>Remove</p>
            </div>
            <br />
            <hr />
            {food_list && food_list.map((item) => {
              if (cartIems && cartIems[item._id] > 0) {
                return (
                  <div key={item._id}>
                    <div className="cart-items-item">
                      <img src={item.images && item?.images[0]} alt={item.name} />
                      <p>{item.name}</p>
                      <p>₹{item?.price}</p>
                      <p>{cartIems[item._id]}</p>
                      <p>₹{item.price * cartIems[item._id]}</p>
                      <p onClick={() => removeFromCart(item._id)}>x</p>
                    </div>
                    <hr />
                  </div>
                );
              }
              return null;
            })}
          </div>
          <div className="cart-buttom">
            <div className="cart-total">
              <h2>Cart Total</h2>
              <div>
                <div className="cart-total-details">
                  <p>Subtotal</p>
                  <p>₹{calculateSubtotal()}</p>
                </div>
                <hr />
                <div className="cart-total-details">
                  <p>Delivery Fee</p>
                  <p>{calculateSubtotal() === 0 ? 0 : 69}</p>
                </div>
                <hr />
                <div className="cart-total-details">
                  <p>Total</p>
                  <p>₹{calculateSubtotal() === 0 ? 0 : calculateSubtotal() + 69}</p>
                </div>
              </div>
              <button onClick={() => navigate('/order')}>PROCEED TO CHECKOUT</button>
            </div>
            <div className="cart-promocode">
              <div>
                <p>If you have a promo code, Enter it here</p>
                <div className="cart-promocode-input">
                  <input type="text" placeholder="Enter Promo Code" />
                  <button>Submit</button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default Cart;
