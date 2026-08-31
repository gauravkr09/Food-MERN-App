import { assets } from "../../assets/assets";
import "./Footer.css";

function Footer() {
  return (
    <footer className="footer" id="footer">
      <div className="footer-content">
        <div className="footer-content-left">
          <img className="foot_logo" src={assets.logo} alt="Rasoii" />
          <p>Manage food items and customer orders from the Rasoii administration dashboard.</p>
        </div>
        <div className="footer-content-center">
          <h2>DASHBOARD</h2>
          <p>Protected food and order management.</p>
        </div>
        <div className="footer-content-right">
          <h2>RASOII</h2>
          <p>Food delivery administration</p>
        </div>
      </div>
      <hr />
      <p className="footer-copyright">Copyright © 2026 Rasoii. All rights reserved.</p>
    </footer>
  );
}

export default Footer;
