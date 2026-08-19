import React from 'react'
import { assets } from '../../assets/assets'
import './Loader.css'

function Loader() {
  return (
    <>
    <div className='loader' style={{background:"white"}}>
        <img className='' src={assets.Bean_Eater} alt="loading img" />
    </div>
    </>
  )
}

export default Loader