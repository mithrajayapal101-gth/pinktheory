import React,{useState,useEffect} from 'react'
import {Link} from 'react-router-dom'
import {getAllProductApi} from '../service/apiService'

function TrendingProducts() {
  const [allProducts,setAllProducts]=useState([])

  useEffect(()=>{
    getAllProducts()
  },[])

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

  return (
    <>
      <section className='cream-bg py-5 px-4 px-md-5'>
        <div className='text-center mb-5'>
          <p className='section-subtitle pink-text'>
            THE BEAUTY EDIT
          </p>
          <h1 className='display-5 fst-italic pink-text mt-3'>
            Trending Now
          </h1>
          <p className='brown-text mt-3'>
            Discover your new beauty favourites.
          </p>
        </div>
        <div className='row g-4'>
          {
            allProducts.slice(0,4).map(item=>(
              <div className='col-12 col-sm-6 col-lg-3' key={item.id}>
                <Link to={`/product/${item.id}`}>
                  <div className='card border-0 rounded-0 shadow-sm h-100'>
                    <img src={item.image} alt={item.name} className='card-img-top rounded-0 trending-img'/>
                    <div className='card-body p-4'>
                      <p className='text-secondary small text-uppercase'>
                        {item.brand}
                      </p>
                      <h3 className='fs-4 brown-text'>
                        {item.name}
                      </h3>
                      <p className='text-warning'>
                        ★ {item.rating}
                      </p>
                      <p className='pink-text fw-semibold mb-0'>
                        ₹{item.price}
                      </p>
                    </div>
                  </div>
                </Link>
              </div>
            ))
          }
        </div>
        <div className='text-center mt-5'>
          <Link to='/products' className='outline-pink-btn px-4 py-3 d-inline-block'>
            Explore All Products →
          </Link>
        </div>
      </section>
    </>
  )
}

export default TrendingProducts