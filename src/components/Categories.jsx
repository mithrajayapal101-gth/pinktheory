import React from 'react'
import {Link} from 'react-router-dom'

function Categories() {
  const categories=[
    {name:"Skincare",image:"https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b"},
    {name:"Makeup",image:"https://images.unsplash.com/photo-1596462502278-27bfdc403348"},
    {name:"Haircare",image:"https://images.unsplash.com/photo-1527799820374-dcf8d9d4a388"},
    {name:"Bodycare",image:"https://images.unsplash.com/photo-1608571423902-eed4a5ad8108"},
    {name:"Fragrance",image:"https://images.unsplash.com/photo-1541643600914-78b084683601"},
    {name:"Beauty Tools",image:"https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9"}
  ]
  return (
    <>
      <section className='cream-bg py-5 px-4 px-md-5'>
        <div className='text-center mb-5'>
          <p className='section-subtitle pink-text'>
            FIND YOUR BEAUTY ESSENTIALS
          </p>
          <h1 className='display-5 pink-text fst-italic mt-3'>
            Explore by Category
          </h1>
          <p className='brown-text mt-3'>
            A little something for every beauty ritual.
          </p>
        </div>
        <div className='row g-4'>
          {
            categories.map(item=>(
              <div className='col-6 col-md-4 col-lg-2 text-center' key={item.name}>
                <Link to={`/products?category=${item.name.toLowerCase()}`}>
                  <div className='category-img-box'>
                    <img src={item.image} alt={item.name} className='category-img'/>
                  </div>
                  <h3 className='pink-text fs-4 mt-3'>
                    {item.name}
                  </h3>
                </Link>
              </div>
            ))
          }
        </div>
      </section>
    </>
  )
}

export default Categories