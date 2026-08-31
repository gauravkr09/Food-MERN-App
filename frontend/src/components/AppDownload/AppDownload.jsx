import { assets } from "../../assets/assets";
import "./AddDownload.css";

function AppDownload() {
  return (
    <section className="app-download" id="app-download" aria-labelledby="download-heading">
      <h2 id="download-heading">For a better experience, get the Rasoii app</h2>
      <p>Mobile applications are coming soon.</p>
      <div className="app-download-platforms" aria-label="Coming soon on mobile stores">
        <img src={assets.play_store} alt="Google Play" />
        <img src={assets.app_store} alt="Apple App Store" />
      </div>
    </section>
  );
}

export default AppDownload;
