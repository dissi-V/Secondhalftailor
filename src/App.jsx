import React from "react";
import { Routes, Route } from "react-router-dom";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Shop from "./pages/Shop";
import CustomOrder from "./pages/CustomOrder";
import OurStory from "./pages/OurStory";
import FAQPage from "./pages/FAQ";
import CategoryArticle from "./pages/CategoryArticle";
import ProductDetail from "./pages/ProductDetail";

export default function App() {
  return (
    <div className="min-h-screen w-full bg-[#FAF7F2] font-sans text-[#1B1712] antialiased">
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/shop" element={<Shop />} />
        <Route path="/custom-order" element={<CustomOrder />} />
        <Route path="/our-story" element={<OurStory />} />
        <Route path="/faq" element={<FAQPage />} />
        <Route path="/categories/:slug" element={<CategoryArticle />} />
        <Route path="/products/:id" element={<ProductDetail />} />
      </Routes>
      <Footer />
    </div>
  );
}
