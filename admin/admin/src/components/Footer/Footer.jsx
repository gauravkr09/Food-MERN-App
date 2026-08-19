import React from 'react'
import './Footer.css'
import { assets } from '../../assets/assets'

function Footer() {
  return (
    <>
    <div className='footer' id='footer'>
        <div className="footer-content">
            <div className="footer-content-left">
              <img className='foot_logo text-dark ' src={assets.logo} alt="" />
            
              <p>Food is more than just sustenance; it is a language that speaks to our senses and brings people together.Food is art, and food is love. And we should show love and appreciation for those who cook it by eating it with relish</p>
              {/* <div className="footer-social-icons  ">
                <a href="https://www.facebook.com/foodhunter222" target="_blank" rel>
                <img src={assets.facebook_icon} alt="" className='text-dark' />
                
                
                </a>
                <a href="https://www.twitter.com/foodhunter222/" target="_blank" rel>
                
                <img src={assets.twitter_icon} alt="" />
                </a>
                <a href="https://www.linkedin.com/foodhunter222/" target="_blank" rel>
                <img src={assets.linkedin_icon} alt="" />
                </a> */}
                {/* <a href="https://www.instagram.com/foodhunter222/" target="_blank" rel>
               
                <i className="fa-brands fa-instagram "  ></i>
                </a> */}

              {/* </div> */}
              <div className="footer-social-icons  ">
                <a href="https://www.facebook.com/foodhunter222"  style={{color:"black"}} id='facebook'  target="_blank" rel>
                {/* <img src={assets.facebook_icon} alt="" className='text-dark' /> */}
                <i className="fa-brands fa-facebook   "></i>
                
                
                </a>
                <a href="https://www.twitter.com/foodhunter222/"  id='twit' style={{color:"black"}} target="_blank" rel>
                <i class="fa-brands fa-twitter"></i>
                
                {/* <img src={assets.twitter_icon} alt="" /> */}
                </a>
                <a href="https://www.linkedin.com/foodhunter222/" id='link' style={{color:"black"}} target="_blank" rel>
                {/* <img src={assets.linkedin_icon} alt="" />
                 */}
                 <i class="fa-brands fa-linkedin"></i>
                </a>
                {/* <a href="https://www.instagram.com/foodhunter222/" target="_blank" rel>
               
                <i className="fa-brands fa-instagram "  ></i>
                </a> */}

              </div>
            </div>
            <div className="footer-content-center">
              <h2>COMPANY</h2>
              <ul>
                <li>Home</li>
                <li>About us</li>
                <li>Delivery</li>
                <li>Privacy policy</li>
              </ul>
            </div>
            <div className="footer-content-right">
             <h2>GET IN TOUCH</h2>
             <ul>
                <li>+91 8829874669</li>
                <li>Rasoi@gmail.com</li>
             </ul>
            </div>
        </div>
        <hr />
        <p className='footer-copyright'>Copyright 2024 @ Rasoi.com - All Right Reserved.</p>
    </div>
    {/* <img src="large_foodure.png" alt="" /> */}
    </>
  )
}

export default Footer
