export default function ProductCard({product, addToCart, setSelected}){
  return(
    <div className="p-3 border rounded-lg flex flex-col items-center hover:shadow-lg cursor-pointer" onClick={()=> setSelected(product)}>
      <img src={product.img} alt={product.name} className="w-20 h-20 object-contain"/>
      <p className="mt-2 text-sm font-semibold">{product.name}</p>
      <p className="mt-2 bg-green-600 text-sm">Rs {product.price}</p>
      <button className="mt-2 bg-green-600 text-white px-3 py-1 rounded text-sm" onClick={(e) =>{
        e.stopPropagation();
        addToCart(product);
      }}>Add to Cart</button>
    </div>
  )
}