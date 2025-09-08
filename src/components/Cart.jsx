export default function Cart({cart, removeFromCart, closeCart}){
  return(
    <div className="fixed top-0 right-0 h-full w-80 bg-white shadow-lg p-4 z-50 overflow-auto">
      <div className="flex justify-between items-center mb-4">
        <h2 className="font-bold text-lg">Cart Items</h2>
        <button className="text-red-500 font-bold text-xl" onClick={closeCart}> x </button>
      </div>

      {cart.length === 0 ? (
        <p className="text-gray-500">Your cart is empty</p>
      ) : (
        cart.map((item) => (
          <div key={item.id} className="flex justify-between items-center mb-2">
            <p>{item.name} (x{item.qty})</p>
            <div className="flex items-center space-x-2">
              <p>Rs {(item.price * item.qty).toFixed(2)}</p>
              <button className="bg-red-500 text-white px-2 py-1 text-xs rounded" onClick={()=> removeFromCart(item.id)}> - </button>
            </div>
          </div>
        ))
      )}

      <p className="font-bold mt-4"> Total: Rs {cart.reduce((sum, item) => sum + item.price * item.qty, 0).toFixed(2)}</p>
    </div>
  )
}