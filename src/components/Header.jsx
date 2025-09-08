import React from 'react'
import {ShoppingCart, Search} from "lucide-react"
import { useNavigate } from 'react-router-dom'

function Header({cartCount, searchTerm, setSearchTerm}) {
const navigate = useNavigate();

  return (
    <header className="flex items-center justify-between p-4 bg-white shadow-sm">
    <h1 onClick={() => navigate("/")}
    className="text-2xl front-bold text-green-600 cursor-pointer">blinkit
    </h1>

    <div className="flex items-center space-x-3">
    <div className="flex items-center bg-gray-100 rounded-md px-3 py-1">
      <Search className="w-4 h-4 text-gray-500"/>
      <input type="text" placeholder='Serach Products' value={searchTerm} onChange ={(e)=>setSearchTerm(e.target.value)}
        className="ml-2 bg-transparent outline-none text-sm"
      />
    </div>

    <button onClick={()=> navigate("/cart")}
    className="flex items-center space-x-1 px-3 py-1 rounded bg-gray-200 text-black">
    <ShoppingCart className="w-4 h-4"/>
    <span>Cart ({cartCount})</span>
    </button>
    </div>

    </header>
  )
}

export default Header