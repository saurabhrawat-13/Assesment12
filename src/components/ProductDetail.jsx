import{useParams, useNavigate} from "react-router-dom"

export default function ProductDetail({products, addToCart}){
  const {id} = useParams();
  const navigate = useNavigate();

  const product = products.find((p)=> p.id === parseInt(id));

  if(!product) return <p className="p-4">Product not found</p>

  return(
    <div className="p-4">
      <button onClick={()=> navigate(-1)} className="mb-4 bg-gray-200 px-3 py-1 rounded"> - Back</button>
      <div className="flex flex-col md:flex-row gap-6">
        <img src={product.img} alt={product.name} className="h-64 w-64 object-contain"/>
        <div>
          <h2 className="text-2xl font-bold">{product.name}</h2>
          <p className="text-gray-600">{product.description}</p>
          <p className="text-green-600 font-bold text-xl mt-2">Rs {product.price}</p>
          <button onClick={()=> addToCart(product)} className="mt-4 bg-green-500 text-white px-4 py-2 rounded">Add to Cart</button>
        </div>
      </div>
    </div>
  )
}