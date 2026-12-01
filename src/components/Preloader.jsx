import React from 'react'

function Preloader() {
  return (
    <>
      <div className='position-fixed top-0 start-0 w-100 vh-100 d-flex justify-content-center align-items-center cream-bg preloader'>
        <img src="/pinktheory.png" alt="Pink Theory" width="256px" className='preloader-img'/>
      </div>
    </>
  )
}

export default Preloader