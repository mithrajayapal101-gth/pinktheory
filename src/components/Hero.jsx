import React from 'react'
import {Link} from 'react-router-dom'
import {FiArrowRight} from 'react-icons/fi'

function Hero() {
  return (
    <>
      <div className='container-fluid pink-bg'>
        <div className='row g-0'>
          {/* Left Section */}
          <div className='col-md-6 d-flex flex-column justify-content-center align-items-start p-4 p-md-5'>
            <p className='pink-text hero-subtitle mb-4'>
              THE ART OF EVERYDAY BEAUTY
            </p>
            <h1 className='pink-text hero-heading'>
              Beauty begins
              <br/>
              <span className='fst-italic'>with you.</span>
            </h1>
            <div className='hero-line my-4'></div>
            <p className='brown-text hero-description mb-4'>
              Discover little luxuries for your everyday rituals.
              Explore a world of skincare, makeup and timeless beauty.
            </p>
            <Link to='/products' className='pink-btn d-flex align-items-center gap-3 px-4 py-3 explore-btn'>
              EXPLORE BEAUTY <FiArrowRight size={18}/>
            </Link>
          </div>
          {/* Right Section */}
          <div className='col-md-6'>
            <img src='/hero.png' alt='Luxury beauty products' className='w-100 hero-img'/>
          </div>
        </div>
      </div>
    </>
  )
}

export default Hero