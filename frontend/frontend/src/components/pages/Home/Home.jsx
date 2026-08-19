import React, { useState } from 'react'
import Header from '../../Header/Header';
// import ExploreMenu from '../../ExploreMenu';
import ExploreMenu from '../../ExploreMenu/ExploreMenu';
// import FoodDisplay from '../../FoodDisplay';
import FoodDisplay from '../../FoodDisplay/FoodDisplay';
import './Home.css'
import AppDownload from '../../AppDownload/AppDownload';



const Home = () => {

  const [category, setCategory]=useState("All");

    return (
      <>
        <div>
          <Header/>  
          <div className="app">
          <ExploreMenu category={category} setCategory={setCategory}/>
          <FoodDisplay category={category}/>
          <AppDownload/>
          </div>
        </div>
        </>
    )
}

export default Home