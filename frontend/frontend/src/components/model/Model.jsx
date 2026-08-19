import React from 'react'

export default function Model() {
  return (
    <>

      {/* <div class="card" {style:{"width: 18rem}}"> */}
      <div className=' d-flex justify-content-center align-items-center rounded-lg  ' >
        <div className="card card text-dark shadow-lg  " style={{ width: '18rem', marginTop: '7rem', height: '15rem' ,background:"#fedd62" }}>
          <div class="card-body d-flex justify-content-center align-items-center flex-column ">
            <h5 class="card-title">Order Status</h5>

            <p class="card-text">Your Order Has Been Placed</p>
          </div>
        </div>
      </div>

    </>
  )
}







