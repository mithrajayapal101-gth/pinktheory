import React from 'react'
import {Link} from 'react-router-dom'
import {FiHeart,FiStar,FiSmile} from 'react-icons/fi'
import Header from '../components/Header'
import Footer from '../components/Footer'

function About() {
  return (
    <>
      <Header/>
      <div className='pink-bg text-center py-5'>
        <p className='section-subtitle pink-text'>
          GET TO KNOW US
        </p>
        <h1 className='display-3 fst-italic pink-text mt-4'>
          Our Story
        </h1>
        <p className='brown-text mt-4'>
          Beauty is personal. Make it yours.
        </p>
      </div>
      {/* About Section */}
      <div className='container-fluid cream-bg px-4 px-md-5 py-5'>
        <div className='row g-5 align-items-center'>
          <div className='col-md-6'>
            <img src="https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b"
              alt="Beauty products"
              className='w-100'
              style={{height:'400px',objectFit:'cover'}}/>
          </div>
          <div className='col-md-6'>
            <h1 className='display-5 fst-italic pink-text'>
              Welcome to Pink Theory
            </h1>
            <p className='brown-text lh-lg mt-4'>
              Pink Theory is your destination for discovering beauty
              essentials that make everyday routines feel special.
            </p>
            <p className='brown-text lh-lg mt-3'>
              From skincare and makeup to haircare and fragrances,
              we bring beauty inspiration together in one place.
              We believe beauty is about confidence, self-expression
              and celebrating yourself.
            </p>
            <Link to='/products'
              className='btn pink-btn rounded-0 px-4 py-3 mt-3'>
              Explore Collection
            </Link>
          </div>
        </div>
      </div>
      {/* Our Values */}
      <div className='container-fluid pink-bg px-4 px-md-5 py-5 text-center'>
        <h1 className='display-5 fst-italic pink-text mb-5'>
          What We Believe In
        </h1>
        <div className='row g-4'>
          <div className='col-md-4'>
            <div className='cream-bg p-4 h-100'>
              <FiHeart size={35} className='pink-text'/>
              <h3 className='pink-text mt-4'>
                Self Love
              </h3>
              <p className='brown-text mt-3'>
                Celebrate your unique beauty.
              </p>
            </div>
          </div>
          <div className='col-md-4'>
            <div className='cream-bg p-4 h-100'>
              <FiStar size={35} className='pink-text'/>
              <h3 className='pink-text mt-4'>
                Everyday Luxury
              </h3>
              <p className='brown-text mt-3'>
                Make every beauty routine special.
              </p>
            </div>
          </div>
          <div className='col-md-4'>
            <div className='cream-bg p-4 h-100'>
              <FiSmile size={35} className='pink-text'/>
              <h3 className='pink-text mt-4'>
                Confidence
              </h3>
              <p className='brown-text mt-3'>
                Feel beautiful in your own way.
              </p>
            </div>
          </div>
        </div>
      </div>
      <Footer/>
    </>
  )
}

export default About