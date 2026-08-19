// import React, { useContext } from 'react'
// import './FoodItem.css'
// import { assets } from '../../assets/assets'
// import { StoreContext } from '../../context/StoreContext'


// function FoodItem({id,name,price,description,image}) {

    
//     const {cartIems,addToCart,removeFromCart} =useContext(StoreContext)

//   return (
// <>

//     <div className='food-item'>
//         <div className='food-item-img-container'>
//             <img className='food-item-image' src={image} alt="" />
//             {!cartIems[id]
//                 ?<img className='add' onClick={()=>addToCart(id)} src={assets.add_icon_white} alt=''/>
//                 :<div className='food-item-counter'>
//                    <img onClick={()=>removeFromCart(id)} src={assets.remove_icon_red} alt="" />
//                    <p>{cartIems[id]}</p>
//                    <img onClick={()=>addToCart(id)} src={assets.add_icon_green} alt=''/>
//                 </div>
//             }
//         </div>
//         <div className='food-item-info'>
//             <div className='food-item-name-rating'>
//                 <p>{name}</p>
//                 <img src={assets.rating_starts} alt=''/>
//             </div>
//             <p className='food-item-desc'>{description}</p>
//             <p className='food-item-price'>₹{price}</p>
//         </div>
//     </div>
//     </>
//   )
// }

// export default FoodItem


// //chatgpt code to check console data



import React, { useContext } from 'react';
import './FoodItem.css';
import { assets } from '../../assets/assets';
import { StoreContext } from '../../context/StoreContext';

function FoodItem({ id, name, price, description, image }) {
    const { cartIems, addToCart, removeFromCart } = useContext(StoreContext);

    // Default cartIems to an empty object if it's undefined
    const cartItems = cartIems || {};

    return (
        <div className='food-item' style={{backgroundColor:"#fee05d"}} >
            <div className='food-item-img-container'>
                <img className='food-item-image' src={image} alt={name} />
                {!cartItems[id] ? (
                    <img
                        className='add'
                        onClick={() => addToCart(id)}
                        src={assets.add_icon_white}
                        alt='Add to cart'
                    />
                ) : (
                    <div className='food-item-counter'>
                        <img
                            onClick={() => removeFromCart(id)}
                            src={assets.remove_icon_red}
                            alt='Remove from cart'
                        />
                        <p>{cartItems[id]}</p>
                        <img
                            onClick={() => addToCart(id)}
                            src={assets.add_icon_green}
                            alt='Add more'
                        />
                    </div>
                )}
            </div>
            <div className='food-item-info'>
                <div className='food-item-name-rating'>
                    <p>{name}</p>
                    <img src={assets.rating_starts} alt='Rating stars' />
                </div>
                <p className='food-item-desc'>{description}</p>
                <p className='food-item-price'>₹{price}</p>
            </div>
        </div>
    );
}

export default FoodItem;

