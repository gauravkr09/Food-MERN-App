// import React from 'react'
// import './Header.css'

// function Header() {
//     const text = document.querySelector("#text");
//     const textLoad = () => {
//         const texts = ["Tasty", "Foodie", "Khana", "Yummy"];
//         let index = 0;
      
//         setInterval(() => {
//           text.textContent = texts[index];
//           index = (index + 1) % texts.length; // cycle through the array
//         }, 3000); // update every 5 seconds
//       };
      
//       textLoad();
//     return (
//         <>
//             {/* <div className='header rounded  '>
//                 <div className='header-contents  '>
//                     <h2 id='order'>Order your favourite food here</h2>
//                     <p id='choose'>Choose from diverse menu featuring a delectable array of dishes crafted with the finest ingredent and culinary expertise . Our delicous meal at a time</p>
//                     <button  className='fs-8' >View Menu</button>
//                 </div>
//             </div> */}
            



//         </>
//     )
// }

// export default Header

import React from 'react'
import './Header.css'

export default function Carousal() {



//     const text = document.querySelector("#text");
// const textLoad = () => {
//     const texts = ["Tasty", "Foodie", "Khana", "Yummy"];
//     let index = 0;
  
//     setInterval(() => {
//       text.textContent = texts[index];
//       index = (index + 1) % texts.length; // cycle through the array
//     }, 3000); // update every 5 seconds
//   };
  
//   textLoad();



    return (
        <>



<div id="carouselExampleCaptions" className="carousel slide mb-4 " data-bs-ride="carousel">
  <div className="carousel-indicators">
    <button type="button" data-bs-target="#carouselExampleCaptions" data-bs-slide-to="0" class="active" aria-current="true" aria-label="Slide 1"></button>
    <button type="button" data-bs-target="#carouselExampleCaptions" data-bs-slide-to="1" aria-label="Slide 2"></button>
    <button type="button" data-bs-target="#carouselExampleCaptions" data-bs-slide-to="2" aria-label="Slide 3"></button>
  </div>
  <div className="carousel-caption d-none d-md-block">
  
      </div>
  <div className="carousel-caption "  style={{zIndex:"10"}} >
                        <form className="d-flex flex-column ">
                            {/* <div className='mb-5' >
                        <span className=" fs-1 ">Food-</span>
                        <span className="fs-1"  id='text' >There is no sincere love than the love of food.</span>
                        </div> */}
                        {/* <div   className='d-flex' >
                            <input className="form-control me-2   border-dark " type="search" placeholder="Search" aria-label="Search" />
                            <button className="btn btn-success" type="submit">Search</button>
                            </div> */}
                        </form>
                    </div>
      
  <div className="carousel-inner">
    <div className="carousel-item active">
    <img src="/carousal1.jpg" className="d-block w-100  image " alt="..." style={{ filter: "brightness(80%" }} />      <div className="carousel-caption d-none d-md-block">
    {/* <div className="carousel-caption ">
                        <form class="d-flex">
                            <input className="form-control me-2" type="search" placeholder="Search" aria-label="Search" />
                            <button className="btn btn-outline-success" type="submit">Search</button>
                        </form>
                    </div> */}
      </div>
    </div>
    <div className="carousel-item">
    <img src="/carousal2.jpg" className="d-block w-100  image " alt="..." style={{ filter: "brightness(80%" }} />      <div className="carousel-caption d-none d-md-block">
    {/* <div className="carousel-caption ">
                        <form class="d-flex">
                            <input className="form-control me-2" type="search" placeholder="Search" aria-label="Search" />
                            <button className="btn btn-outline-success" type="submit">Search</button>
                        </form>
                    </div> */}
      </div>
    </div>
    <div className="carousel-item">
    <img src="/carousal.png" className="d-block w-100  image " alt="..." style={{ filter: "brightness(80%" }} />      <div className="carousel-caption d-none d-md-block">
        {/* <div className="carousel-caption ">
                        <form class="d-flex">
                            <input className="form-control me-2" type="search" placeholder="Search" aria-label="Search" />
                            <button className="btn btn-outline-success" type="submit">Search</button>
                        </form>
                    </div> */}
      </div>
    </div>
  </div>
  <button className="carousel-control-prev" type="button" data-bs-target="#carouselExampleCaptions" data-bs-slide="prev">
    <span className="carousel-control-prev-icon" aria-hidden="true"></span>
    <span className="visually-hidden">Previous</span>
  </button>
  <button className="carousel-control-next" type="button" data-bs-target="#carouselExampleCaptions" data-bs-slide="next">
    <span className="carousel-control-next-icon" aria-hidden="true"></span>
    <span className="visually-hidden">Next</span>
  </button>
</div>

        </>
    )
}
