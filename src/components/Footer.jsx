import React from 'react'
import {Link} from 'react-router-dom'
import {FaInstagram,FaFacebook} from 'react-icons/fa'
import {FiMail} from 'react-icons/fi'

function Footer() {
  return (
    <>
      <footer className='darkpink-bg text-white px-4 px-md-5 pt-5'>
        <div className='row g-5'>
          {/* Brand */}
          <div className='col-12 col-sm-6 col-lg-3'>
            <h1 className='fst-italic'>pink theory.</h1>
            <p className='footer-logo-text mt-2'>
              BEAUTY, REDEFINED.
            </p>
            <p className='small mt-4'>
              Discover little luxuries for your everyday beauty rituals.
            </p>
            <div className='d-flex gap-4 mt-4 fs-5'>
              <FaInstagram/>
              <FaFacebook/>
              <FiMail/>
            </div>
          </div>
          {/* Quick Links */}
          <div className='col-12 col-sm-6 col-lg-3'>
            <h3 className='fs-4 mb-4'>Quick Links</h3>
            <div className='d-flex flex-column gap-3 small footer-links'>
              <Link to='/'>Home</Link>
              <Link to='/products'>Products</Link>
              <Link to='/wishlist'>Wishlist</Link>
              <Link to='/cart'>Cart</Link>
              <Link to='/about'>About Us</Link>
            </div>
          </div>
          {/* Categories */}
          <div className='col-12 col-sm-6 col-lg-3'>
            <h3 className='fs-4 mb-4'>Categories</h3>
            <div className='d-flex flex-column gap-3 small footer-links'>
              <Link to='/products?category=skincare'>Skincare</Link>
              <Link to='/products?category=makeup'>Makeup</Link>
              <Link to='/products?category=haircare'>Haircare</Link>
              <Link to='/products?category=bodycare'>Bodycare</Link>
              <Link to='/products?category=fragrance'>Fragrance</Link>
            </div>
          </div>
          {/* Contact */}
          <div className='col-12 col-sm-6 col-lg-3'>
            <h3 className='fs-4 mb-4'>Contact Us</h3>
            <p className='small mb-3'>hello@pinktheory.com</p>
            <p className='small mb-3'>Kerala, India</p>
            <p className='small'>Made with ♡ for beauty lovers.</p>
          </div>
        </div>
        <div className='footer-bottom mt-5 py-4 text-center small'>
          © 2026 Pink Theory. All Rights Reserved.
        </div>
      </footer>
    </>
  )
}

export default Footer