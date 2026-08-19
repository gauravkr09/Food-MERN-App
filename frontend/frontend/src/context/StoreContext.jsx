import axios from "axios";
import { jwtDecode } from "jwt-decode";
import { createContext, useEffect, useState } from "react";
// import { food_list } from "../assets/assets"



export const StoreContext = createContext(null);

const StoreContextProvider = (props) => {

    const [cartIems, setCartItem] = useState({});
    const Url = "http://localhost:9000"
    const [token,setToken] = useState("")
    const [food_list, setFoodList] = useState([])
    const storageToken = localStorage.getItem('token')
    // if(storageToken){
        const decoded = storageToken && jwtDecode(storageToken)
        // console.log(decoded)

    // }
    
console.log(cartIems);

const loadcartdata = async (token)=>{
    const response = await axios.post(Url +`/cart/get/${decoded._id}`)
    setCartItem(response.data.cartdata)
}


    const addToCart = async (itemId) => {
        if (!cartIems[itemId]) {
            setCartItem((prev) => ({ ...prev, [itemId]: 1 }))
        }
        else {
            setCartItem((prev) => ({ ...prev, [itemId]: prev[itemId] + 1 }))
        }
        if(token){
            await axios.post(Url +`/cart/add/${decoded._id}`,{itemId},{headers:{token}})
        }
    }

    const removeFromCart = async (itemId) => {
        setCartItem((prev) => ({ ...prev, [itemId]: prev[itemId] - 1 }))
        if(token){
            await axios.post(Url +`/cart/remove/${decoded._id}`,{itemId},{headers:{token}})
        }
    }

    const getTotalCartAmount = () => {
        let totalAmount = 0;
        for (const item in cartIems) {
            
            if (cartIems[item] > 0) {
                let itemInfo = food_list.find((product) => product._id === item);
                totalAmount += itemInfo?.price * cartIems[item];
            }

        }
        return totalAmount;
    }

    const fetchFoodList = async ()=>{
        const response = await axios.get(Url+"/api/list")
        setFoodList(response.data.data)
    
    }



    // useEffect(()=>{
    //     if (localStorage.getItem("token")){
    //         setToken(localStorage.getItem("token"))
    //     }
        
    // },[])


    useEffect(()=>{
    
        async function loadData(){
            await fetchFoodList();
            if (localStorage.getItem("token")){
                setToken(localStorage.getItem("token"))
                await loadcartdata(localStorage.getItem("token"))
            }
        }
        loadData();
    },[])
    


    const contextValue = {
        food_list,
        cartIems,
        setCartItem,
        addToCart,
        removeFromCart,
        getTotalCartAmount,
        Url,
        token,
        setToken
    };

    return (
        <StoreContext.Provider value={contextValue}>
            {props.children}
        </StoreContext.Provider>
    );
};

export default StoreContextProvider;



