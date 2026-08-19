import React from 'react'
import './AddDownload.css'
import { assets } from '../../assets/assets'

function AppDownload() {
  return (
    <>
    <div className='app-download' id='app-download'>
        {/* <p>For Better Experience Download <br/>Tomato App</p> */}
        <h2>For Better Experience Download<br/>Food Hunter App</h2>
        <div className='app-download-platforms'>
            <img src={assets.play_store} alt="" />
            <img src={assets.app_store} alt="" />
        </div>
    </div>
    </>
  )
}

export default AppDownload