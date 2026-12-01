import React,{useState,useEffect} from 'react'
import Header from '../components/Header'
import Footer from '../components/Footer'
import {Link,useSearchParams} from 'react-router-dom'
import {FiSearch,FiHeart,FiShoppingCart} from 'react-icons/fi'
import {getAllProductApi} from '../service/apiService'
import {addToWishlist} from '../service/wishlistService'
import {addToCart} from '../service/cartService'

function Products() {
  const [allProducts,setAllProducts]=useState([])
  const [searchKey,setsearchKey]=useState("")
  const [searchParams,setSearchParams]=useSearchParams()
  const [currentpage,setCurrentpage]=useState(1)

  const category=searchParams.get("category") || "all"

  useEffect(()=>{
    getAllProducts()
  },[])

  useEffect(()=>{
    setCurrentpage(1)
  },[searchKey,category])

  const getAllProducts=async()=>{
    try{
      const response=await getAllProductApi()
      if(response.status===200){
        setAllProducts(response.data)
      }
    }catch(error){
      console.log(error);
    }
  }

  const filteredProducts=allProducts.filter(item=>
    (category==="all" || item.category===category) &&
    (item.name.toLowerCase().includes(searchKey.toLowerCase()) ||
    item.brand.toLowerCase().includes(searchKey.toLowerCase()))
  )

  const productPerpage=4
  const totalpages=Math.ceil(filteredProducts.length/productPerpage)
  const currentpageLastIndex=currentpage*productPerpage
  const currentpageFirstIndex=currentpageLastIndex-productPerpage
  const visibleProductArray=filteredProducts.slice(currentpageFirstIndex,currentpageLastIndex)

  const navigateNextpage=()=>{
    if(currentpage<totalpages){
      setCurrentpage(currentpage+1)
    }
  }

  const navigatePrepage=()=>{
    if(currentpage>1){
      setCurrentpage(currentpage-1)
    }
  }

  return (
    <>
      <Header/>
      <div className='container-fluid cream-bg px-4 px-md-5 py-5'>
        <div className='text-center mb-5'>
          <p className='section-subtitle pink-text'>DISCOVER YOUR BEAUTY</p>
          <h1 className='display-4 fst-italic pink-text'>Explore Products</h1>
          <p className='brown-text'>Find your everyday beauty essentials.</p>
        </div>
        <div className='row g-3 mb-4'>
          <div className='col-md-8'>
            <div className='input-group'>
              <span className='input-group-text bg-white pink-text'>
                <FiSearch/>
              </span>
              <input type="text"
                className='form-control'
                placeholder='Search products or brands...'
                value={searchKey}
                onChange={e=>setsearchKey(e.target.value)}/>
            </div>
          </div>
          <div className='col-md-4'>
            <select className='form-select'
              value={category}
              onChange={e=>setSearchParams({category:e.target.value})}>
              <option value="all">All Categories</option>
              <option value="skincare">Skincare</option>
              <option value="makeup">Makeup</option>
              <option value="haircare">Haircare</option>
              <option value="bodycare">Bodycare</option>
              <option value="fragrance">Fragrance</option>
              <option value="beauty tools">Beauty Tools</option>
            </select>
          </div>
        </div>
        <p className='brown-text mb-4'>
          Showing {visibleProductArray.length} of {filteredProducts.length} products
        </p>
        <div className='row g-4'>
          {
            visibleProductArray.length>0?
            visibleProductArray.map(item=>(
              <div className='col-12 col-sm-6 col-lg-3' key={item.id}>
                <div className='card border-0 rounded-0 shadow-sm h-100'>
                  <Link to={`/product/${item.id}`}>
                    <img src={item.image} alt={item.name}
                      className='card-img-top rounded-0 trending-img'/>
                  </Link>
                  <div className='card-body p-4'>
                    <p className='text-secondary small text-uppercase'>
                      {item.brand}
                    </p>
                    <Link to={`/product/${item.id}`}>
                      <h3 className='fs-4 brown-text'>{item.name}</h3>
                    </Link>
                    <p className='text-warning'>★ {item.rating}</p>
                    <h5 className='pink-text'>₹{item.price}</h5>
                    <div className='d-flex gap-2 mt-3'>
                      <button className='btn pink-btn flex-grow-1'
                        onClick={()=>addToCart(item)}>
                        <FiShoppingCart className='me-2'/>
                        Add to Cart
                      </button>
                      <button className='btn outline-pink-btn'
                        onClick={()=>addToWishlist(item)}
                        aria-label='Add to wishlist'>
                        <FiHeart size={20}/>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            )):
            <h4 className='text-center pink-text py-5'>
              No Products Found
            </h4>
          }
        </div>
        {
          totalpages>1 &&
          <div className='d-flex justify-content-center align-items-center gap-4 mt-5'>
            <button className='btn outline-pink-btn'
              onClick={navigatePrepage}
              disabled={currentpage===1}>
              Previous
            </button>
            <span className='pink-text'>
              {currentpage} of {totalpages}
            </span>
            <button className='btn outline-pink-btn'
              onClick={navigateNextpage}
              disabled={currentpage===totalpages}>
              Next
            </button>
          </div>
        }
      </div>
      <Footer/>
    </>
  )
}

export default Products