import { assets } from '../../assets/assets'
import './Loader.css'

function Loader() {
  return (
    <div className='loader' style={{background:"white"}}>
        <img src={assets.Bean_Eater} alt="Loading menu" />
    </div>
  )
}

export default Loader
