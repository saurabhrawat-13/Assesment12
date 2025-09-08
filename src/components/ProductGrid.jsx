import React from 'react'
import { useNavigate } from 'react-router-dom'

export default function ProductGrid({products, addToCart}){
  const navigate = useNavigate();
  return(
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 p-4">
      {products.map((product)=>(
        <div key={product.id} className='bg-white shadow rounded-lg p-4 cursor-pointer flex flex-col'>
          <img 
            src={product.img}
            alt={product.name}
            className='h-40 w-full object-contain mb-2'
            onClick = {()=> navigate(`/product/${product.id}`)}
          />
          <h3 className='text-sm font-medium truncate' title={product.name}>{product.name}</h3>
          <p className='text-green-600 font-bold mt-1'>Rs {product.price}</p>

          <button onClick={()=>addToCart(product)} className='mt-auto w-full bg-green-500 text-white py-1 rounded'>Add to Cart</button>
        </div>
      ))}
    </div>
  )
}