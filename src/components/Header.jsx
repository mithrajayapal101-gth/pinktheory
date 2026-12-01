import React,{useState,useEffect} from 'react'
import {Link} from 'react-router-dom'
import {FiSearch,FiHeart,FiShoppingCart} from 'react-icons/fi'
import {getAllWishlistApi,getAllCartApi} from '../service/apiService'

function Header() {
  const [wishlistCount,setWishlistCount]=useState(0)
  const [cartCount,setCartCount]=useState(0)

  useEffect(()=>{
    getCounts()
    window.addEventListener("updateCount",getCounts)
    return ()=>{
      window.removeEventListener("updateCount",getCounts)
    }
  },[])

  const getCounts=async()=>{
    try{
      const wishlistResponse=await getAllWishlistApi()
      if(wishlistResponse.status===200){
        setWishlistCount(wishlistResponse.data.length)
      }
      const cartResponse=await getAllCartApi()
      if(cartResponse.status===200){
        setCartCount(cartResponse.data.reduce((total,item)=>total+item.quantity,0))
      }
    }catch(error){
      console.log(error);
    }
  }

  return (
    <>
      <div className='darkpink-bg text-white text-center py-2 announcement'>
        Beauty begins with you — Discover your everyday essentials ♡
      </div>
      <header className='cream-bg pink-text'>
        <div className='d-flex justify-content-between align-items-center px-3 px-md-5 py-4'>
          <Link to='/products' className='pink-text' aria-label='Search products'>
            <FiSearch size={23}/>
          </Link>
          <Link to='/' className='text-center pink-text'>
            <h1 className='display-5 fst-italic fw-semibold mb-0'>pink theory.</h1>
            <p className='logo-text mt-1 mb-0'>BEAUTY, REDEFINED.</p>
          </Link>
          <div className='d-flex align-items-center gap-3'>
            <Link to='/wishlist' className='pink-text position-relative' aria-label='Wishlist'>
              <FiHeart size={23}/>
              {
                wishlistCount>0 &&
                <span className='position-absolute top-0 start-100 translate-middle badge rounded-pill darkpink-bg'>
                  {wishlistCount}
                </span>
              }
            </Link>
            <Link to='/cart' className='pink-text position-relative' aria-label='Cart'>
              <FiShoppingCart size={23}/>
              {
                cartCount>0 &&
                <span className='position-absolute top-0 start-100 translate-middle badge rounded-pill darkpink-bg'>
                  {cartCount}
                </span>
              }
            </Link>
          </div>
        </div>
        <nav className='d-flex flex-wrap justify-content-center align-items-center gap-3 gap-md-5 py-3 header-nav'>
          <Link to='/'>HOME</Link>
          <Link to='/products?category=skincare'>SKINCARE</Link>
          <Link to='/products?category=makeup'>MAKEUP</Link>
          <Link to='/products?category=haircare'>HAIRCARE</Link>
          <Link to='/products?category=bodycare'>BODYCARE</Link>
          <Link to='/products'>EXPLORE ALL</Link>
          <Link to='/about'>ABOUT US</Link>
        </nav>
      </header>
    </>
  )
}

export default Header