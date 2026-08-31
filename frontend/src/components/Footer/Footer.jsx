import { Link } from "react-router-dom";
import { assets } from "../../assets/assets";
import "./Footer.css";

function Footer() {
  return (
    <footer className="footer" id="footer">
      <div className="footer-content">
        <div className="footer-content-left">
          <img className="foot_logo" src={assets.food_hunter222} alt="Rasoii" />
          <p>
            Enjoy quick access to your favourite meals through a secure, responsive food-delivery experience.
          </p>
          <div className="footer-social-icons">
            <a href="https://www.facebook.com/" aria-label="Facebook" target="_blank" rel="noreferrer"><i className="fa-brands fa-facebook" /></a>
            <a href="https://www.twitter.com/" aria-label="Twitter" target="_blank" rel="noreferrer"><i className="fa-brands fa-twitter" /></a>
            <a href="https://www.linkedin.com/in/gaurav-kumar-dev/" aria-label="LinkedIn" target="_blank" rel="noreferrer"><i className="fa-brands fa-linkedin" /></a>
          </div>
        </div>
        <div className="footer-content-center">
          <h2>QUICK LINKS</h2>
          <ul>
            <li><Link to="/">Home</Link></li>
            <li><a href="/#explore-menu">Menu</a></li>
            <li><Link to="/my-orders">My Orders</Link></li>
          </ul>
        </div>
        <div className="footer-content-right">
          <h2>GET IN TOUCH</h2>
          <ul>
            <li><a href="tel:+917260830649">+91 7260830649</a></li>
            <li><a href="mailto:gauravkr200509@gmail.com">gauravkr200509@gmail.com</a></li>
          </ul>
        </div>
      </div>
      <hr />
      <p className="footer-copyright">Copyright © 2026 Rasoii. All rights reserved.</p>
    </footer>
  );
}

export default Footer;
