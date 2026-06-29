import { Route, Routes } from "react-router-dom"
import ListingPage from "./Pages/ListingPage"
import Navbar from "./Components/Navbar"
import CartPage from "./Pages/CartPage"
import ProductPage from "./Pages/ProductPage"


const App = () => {
  return (
   <div className="min-h-screen bg-gray-100">
    <Navbar/>
    <Routes>
      <Route path="/" element={<ListingPage />} />
      <Route path="/product/:id" element={<ProductPage />} />
      <Route path="/cart" element={<CartPage />} />
    </Routes>
    </div>
  )
}

export default App