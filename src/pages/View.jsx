import React,{useState,useEffect} from 'react'
import Header from '../components/Header'
import Footer from '../components/Footer'
import {Link,useParams} from 'react-router-dom'
import {FiHeart,FiShoppingCart,FiArrowLeft} from 'react-icons/fi'
import {viewProductApi} from '../service/apiService'
import {addToWishlist} from '../service/wishlistService'
import {addToCart} from '../service/cartService'

function View() {
  const {id}=useParams()
  const [product,setProduct]=useState({})
  const [loading,setLoading]=useState(true)

  useEffect(()=>{
    getProduct()
  },[id])

  const getProduct=async()=>{
    setLoading(true)
    setProduct({})
    try{
      const response=await viewProductApi(id)
      if(response.status===200){
        setProduct(response.data)
      }
    }catch(error){
      console.log(error);
    }finally{
      setLoading(false)
    }
  }

  return (
    <>
      <Header/>
      <div className='container cream-bg py-5'>
        <Link to='/products' className='pink-text'>
          <FiArrowLeft className='me-2'/>
          Back to Products
        </Link>
        {
          loading?
          <h4 className='text-center pink-text py-5'>Loading...</h4>:
          product.id?
          <div className='row g-5 align-items-center my-3'>
            <div className='col-md-6'>
              <img src={product.image} alt={product.name}
                className='w-100 shadow-sm'
                style={{height:'500px',objectFit:'cover'}}/>
            </div>
            <div className='col-md-6'>
              <p className='section-subtitle pink-text text-uppercase'>
                {product.brand}
              </p>
              <h1 className='display-4 brown-text fst-italic'>
                {product.name}
              </h1>
              <p className='text-warning fs-5'>
                ★ {product.rating}
              </p>
              <h2 className='pink-text my-4'>₹{product.price}</h2>
              <hr/>
              <p className='brown-text text-capitalize'>
                Category: {product.category}
              </p>
              <p className='brown-text'>
                Discover a little luxury for your everyday beauty routine.
              </p>
              <div className='d-flex gap-3 mt-4'>
                <button className='btn pink-btn px-4 py-3 flex-grow-1'
                  onClick={()=>addToCart(product)}>
                  <FiShoppingCart className='me-2'/>
                  Add to Cart
                </button>
                <button className='btn outline-pink-btn px-4'
                  onClick={()=>addToWishlist(product)}
                  aria-label='Add to wishlist'>
                  <FiHeart size={22}/>
                </button>
              </div>
            </div>
          </div>:
          <h4 className='text-center pink-text py-5'>
            Product Not Found
          </h4>
        }
      </div>
      <Footer/>
    </>
  )
}

export default View