import React,{useState,useEffect} from 'react'
import Header from '../components/Header'
import Footer from '../components/Footer'
import {Link} from 'react-router-dom'
import {FiShoppingCart,FiTrash2,FiPlus,FiMinus} from 'react-icons/fi'
import {getAllCartApi,updateCartApi,deleteCartApi} from '../service/apiService'
import {toast} from 'react-toastify'

function Cart() {
  const [allCart,setAllCart]=useState([])

  useEffect(()=>{
    getAllCart()
  },[])

  const getAllCart=async()=>{
    try{
      const response=await getAllCartApi()
      if(response.status===200){
        setAllCart(response.data)
      }
    }catch(error){
      console.log(error);
      toast.error("Unable to load cart")
    }
  }

  const updateQuantity=async(item,quantity)=>{
    if(quantity>=1){
      try{
        const response=await updateCartApi(item.id,{
          ...item,
          quantity:quantity
        })
        if(response.status===200){
          getAllCart()
        }
      }catch(error){
        console.log(error);
        toast.error("Unable to update quantity")
      }
    }
  }

  const deleteCart=async(id)=>{
    if(confirm("Are you sure you want to remove this product?")){
      try{
        const response=await deleteCartApi(id)
        if(response.status===200){
          toast.success("Product removed from cart")
          getAllCart()
        }
      }catch(error){
        console.log(error);
        toast.error("Something went wrong")
      }
    }
  }

  const totalQuantity=allCart.reduce((total,item)=>total+item.quantity,0)

  const totalPrice=allCart.reduce((total,item)=>total+(item.price*item.quantity),0)

  return (
    <>
      <Header/>
      <div className='container-fluid cream-bg px-4 px-md-5 py-5'
        style={{minHeight:'60vh'}}>
        <div className='text-center mb-5'>
          <p className='section-subtitle pink-text'>YOUR BEAUTY ESSENTIALS</p>
          <h1 className='display-4 fst-italic pink-text'>Shopping Cart</h1>
          <p className='brown-text'>
            A little luxury awaits you.
          </p>
        </div>
        {
          allCart.length>0?
          <div className='row g-4'>
            {/* Cart Products */}
            <div className='col-lg-8'>
              {
                allCart.map(item=>(
                  <div className='card border-0 rounded-0 shadow-sm mb-3 p-3'
                    key={item.id}>
                    <div className='row g-3 align-items-center'>
                      <div className='col-md-3'>
                        <Link to={`/product/${item.productId}`}>
                          <img src={item.image} alt={item.name}
                            className='w-100'
                            style={{height:'150px',objectFit:'cover'}}/>
                        </Link>
                      </div>
                      <div className='col-md-4'>
                        <p className='small text-secondary text-uppercase mb-1'>
                          {item.brand}
                        </p>
                        <Link to={`/product/${item.productId}`}>
                          <h4 className='brown-text'>{item.name}</h4>
                        </Link>
                        <p className='pink-text mb-0'>₹{item.price}</p>
                      </div>
                      <div className='col-md-3'>
                        <div className='d-flex align-items-center gap-3'>
                          <button className='btn outline-pink-btn'
                            disabled={item.quantity===1}
                            onClick={()=>updateQuantity(item,item.quantity-1)}
                            aria-label='Decrease quantity'>
                            <FiMinus/>
                          </button>
                          <span className='brown-text'>{item.quantity}</span>
                          <button className='btn outline-pink-btn'
                            onClick={()=>updateQuantity(item,item.quantity+1)}
                            aria-label='Increase quantity'>
                            <FiPlus/>
                          </button>
                        </div>
                      </div>
                      <div className='col-md-2 text-md-end'>
                        <h5 className='pink-text'>
                          ₹{item.price*item.quantity}
                        </h5>
                        <button className='btn pink-text'
                          onClick={()=>deleteCart(item.id)}
                          aria-label='Remove product'>
                          <FiTrash2 size={20}/>
                        </button>
                      </div>
                    </div>
                  </div>
                ))
              }
              <Link to='/products'
                className='btn outline-pink-btn px-4 py-3 mt-3'>
                Continue Shopping
              </Link>
            </div>
            {/* Cart Summary */}
            <div className='col-lg-4'>
              <div className='pink-bg p-4'>
                <h2 className='pink-text mb-4'>Cart Summary</h2>
                <div className='d-flex justify-content-between brown-text mb-3'>
                  <span>Total Items</span>
                  <span>{totalQuantity}</span>
                </div>
                <div className='d-flex justify-content-between brown-text mb-3'>
                  <span>Subtotal</span>
                  <span>₹{totalPrice}</span>
                </div>
                <hr/>
                <div className='d-flex justify-content-between pink-text'>
                  <h4>Total</h4>
                  <h4>₹{totalPrice}</h4>
                </div>
                <Link to='/products'
                  className='btn pink-btn w-100 py-3 mt-4'>
                  Explore More Products
                </Link>
              </div>
            </div>
          </div>:
          <div className='text-center py-5'>
            <FiShoppingCart size={65} className='pink-text mb-4'/>
            <h2 className='pink-text'>Your cart is empty</h2>
            <p className='brown-text'>
              Discover beauty essentials you'll love.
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

export default Cart