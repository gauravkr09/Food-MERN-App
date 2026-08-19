import React, { useEffect, useState } from 'react'
import './App.css'
import Navbar from './components/Navbar/Navbar';
import {BrowserRouter as Router, Routes ,Route } from 'react-router-dom';
import Home from './components/pages/Home/Home'; 
import PlaceOrder from './components/pages/PlaceOrder/PlaceOrder';
import Cart from './components/pages/Cart/Cart';
import ExploreMenu from './components/ExploreMenu/ExploreMenu';
import Loader from './components/Loader/Loader';
import Footer from './components/Footer/Footer';
import Login from './components/Login/Login';
import Model from "./components/model/Model"






function App() {
  
  const [showLogin,setShowLogin]=useState(false)






// loading
  const [loading, setLoading] = useState(true);  // loading = true

  useEffect(() => {  
      const timer = setTimeout(() => {  
          setLoading( false ); // Set loading to false after 6 seconds  
      }, 1500);  

      // Cleanup the timer when the component unmounts  
      return () => clearTimeout(timer);

    },[])

  return (
    loading ? (  
      <Loader/>  
) : (
    <>  
    {showLogin?<Login setShowLogin={setShowLogin}/>:<></>}
   
    <Router>
      <Navbar setShowLogin={setShowLogin}/>
      <Routes>
        <Route path='/' element={<Home/>} />
        {/* <Route path='/Cart' element={<Cart/>}/> */}
        <Route path='Cart' element={<Cart/>}/>
        <Route path='order' element={<PlaceOrder/>}/>
        <Route path='/ExploreMenu' element={<ExploreMenu/>}/>
        <Route path='/model' element={<Model/>}/>
        
      </Routes>
    </Router>
    {/* </div> */}
    <Footer/>
    
    </>
  )
)
}

export default App
