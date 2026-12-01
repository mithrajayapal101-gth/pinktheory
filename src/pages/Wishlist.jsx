import React,{useState,useEffect} from 'react'
import Header from '../components/Header'
import Footer from '../components/Footer'
import {Link} from 'react-router-dom'
import {FiHeart,FiTrash2,FiShoppingCart} from 'react-icons/fi'
import {getAllWishlistApi,deleteWishlistApi} from '../service/apiService'
import {addToCart} from '../service/cartService'
import {toast} from 'react-toastify'

function Wishlist() {
  const [allWishlist,setAllWishlist]=useState([])

  useEffect(()=>{
    getAllWishlist()
  },[])

  const getAllWishlist=async()=>{
    try{
      const response=await getAllWishlistApi()
      if(response.status===200){
        setAllWishlist(response.data)
      }
    }catch(error){
      console.log(error);
      toast.error("Unable to load wishlist")
    }
  }

  const deleteWishlist=async(id)=>{
    if(confirm("Are you sure you want to remove this product?")){
      try{
        const response=await deleteWishlistApi(id)
        if(response.status===200){
          toast.success("Product removed from wishlist")
          getAllWishlist()
        }
      }catch(error){
        console.log(error);
        toast.error("Something went wrong")
      }
    }
  }

  const moveToCart=async(item)=>{
    const result=await addToCart(item)
    if(result){
      try{
        const response=await deleteWishlistApi(item.id)
        if(response.status===200){
          getAllWishlist()
        }
      }catch(error){
        console.log(error);
        toast.error("Added to cart but unable to remove from wishlist")
      }
    }
  }

  return (
    <>
      <Header/>
      <div className='container-fluid cream-bg px-4 px-md-5 py-5'
        style={{minHeight:'60vh'}}>
        <div className='text-center mb-5'>
          <p className='section-subtitle pink-text'>YOUR BEAUTY FAVOURITES</p>
          <h1 className='display-4 fst-italic pink-text'>My Wishlist</h1>
          <p className='brown-text'>
            A little collection of everything you love.
          </p>
        </div>
        {
          allWishlist.length>0?
          <>
            <p className='brown-text mb-4'>
              {allWishlist.length} saved products
            </p>
            <div className='row g-4'>
              {
                allWishlist.map(item=>(
                  <div className='col-12 col-sm-6 col-lg-3' key={item.id}>
                    <div className='card border-0 rounded-0 shadow-sm h-100'>
                      <Link to={`/product/${item.productId}`}>
                        <img src={item.image} alt={item.name}
                          className='card-img-top rounded-0 trending-img'/>
                      </Link>
                      <div className='card-body p-4'>
                        <p className='text-secondary small text-uppercase'>
                          {item.brand}
                        </p>
                        <Link to={`/product/${item.productId}`}>
                          <h3 className='fs-4 brown-text'>{item.name}</h3>
                        </Link>
                        <p className='text-warning'>★ {item.rating}</p>
                        <h5 className='pink-text'>₹{item.price}</h5>
                        <div className='d-flex gap-2 mt-3'>
                          <button className='btn pink-btn flex-grow-1'
                            onClick={()=>moveToCart(item)}>
                            <FiShoppingCart className='me-2'/>
                            Add to Cart
                          </button>
                          <button className='btn outline-pink-btn'
                            onClick={()=>deleteWishlist(item.id)}
                            aria-label='Remove from wishlist'>
                            <FiTrash2 size={20}/>
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))
              }
            </div>
          </>:
          <div className='text-center py-5'>
            <FiHeart size={65} className='pink-text mb-4'/>
            <h2 className='pink-text'>Your wishlist is empty</h2>
            <p className='brown-text'>
              Save your favourite beauty products here.
            </p>
            <Link to='/products' className='btn pink-btn px-4 py-3 mt-3'>
              Explore Products
            </Link>
          </div>
        }
      </div>
      <Footer/>
    </>
  )
}

export default Wishlist