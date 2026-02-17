// src/App.jsx
import { BrowserRouter, Routes, Route } from "react-router-dom";

// Pages
import HomePage from "./pages/HomePage";
import AnimalsPage from "./features/animals/AnimalsPage";
import CategoriesPage from "./features/categories/CategoriesPage";
import WishlistPage from "./features/wishlist/WishlistPage"; 
import CartPage from "./features/cart/CartPage";
import AnimalDetail from "./features/animals/AnimalDetail";


function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          {/* Homepage */}
          <Route index element={<HomePage />} />

          {/* Animals */}
          <Route path="animals" element={<AnimalsPage />} />
          <Route path="animals/:id" element={<AnimalDetail />} />

          {/* Categories */}
          <Route path="categories" element={<CategoriesPage />} />

          {/* Wishlist & Cart */}
          <Route path="wishlist" element={<WishlistPage />} />
          <Route path="cart" element={<CartPage />} />

          {/* Fallback route */}
          <Route path="*" element={<HomePage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;


