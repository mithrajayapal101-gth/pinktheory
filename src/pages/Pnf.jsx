import React from 'react'
import {Link} from 'react-router-dom'
import {FiArrowLeft} from 'react-icons/fi'

function Pnf() {
  return (
    <>
      <div className='min-vh-100 cream-bg d-flex flex-column justify-content-center align-items-center text-center px-4'>
        <h2 className='fst-italic pink-text'>
          pink theory.
        </h2>
        <h1 className='pink-text mt-4'
          style={{fontSize:'clamp(100px,20vw,180px)',lineHeight:1}}>
          404
        </h1>
        <h2 className='display-6 fst-italic pink-text mt-4'>
          Oops! Beauty Lost Its Way.
        </h2>
        <p className='brown-text mt-4' style={{maxWidth:'450px'}}>
          The page you're looking for doesn't exist.
          Let's get you back to something beautiful.
        </p>
        <Link to='/'
          className='btn pink-btn rounded-0 d-flex align-items-center gap-3 px-4 py-3 mt-4'>
          <FiArrowLeft/> Back to Home
        </Link>
      </div>
    </>
  )
}

export default Pnf