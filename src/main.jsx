import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router";
import "./assets/css/style.css"
import Header from "./assets/components/common/Header";
import Footer from "./assets/components/common/Footer";
import Home from "./assets/components/common/Home";
import CommonLayout from "./assets/components/common/CommonLayout";
import ProductListing from "./ProductListing";
import Cart from "./assets/components/common/Cart";
import CardCard from "./assets/components/common/Cardcart";


const root = document.getElementById("root");

ReactDOM.createRoot(root).render(
  <BrowserRouter>
    <Routes>
      <Route element={<CommonLayout/>}>
      <Route path="/" element={<Home/>} />
        <Route path="/product-listing" element={<ProductListing/>} />
         <Route path="/product-details/:id" element={<Home/>} />
         <Route path="/view-cart" element={<Cart/>} />
      </Route>
    </Routes>
  </BrowserRouter>,  
);


// import React from "react";
// import ReactDOM from "react-dom/client";
// import { BrowserRouter, Routes, Route } from "react-router";
// import './assets/css/style.css'
// import HomePage from "./Components/HomePage";
// import CommonLayout from "./Components/Common/CommonLayout";
// import ProductListing from "./Components/ProductListing";
// import Cart from "./Components/Cart";

// const root = document.getElementById("root");

// ReactDOM.createRoot(root).render(
//   <BrowserRouter>
//     <Routes>

//       <Route element={ <CommonLayout/> }>
//         <Route path="/" element={<HomePage />} />
//         <Route path="/product-listings" element={<ProductListing />} />
//          <Route path="/product-details/:id" element={<HomePage />} />
//          <Route path="/view-cart" element={<Cart />} />
//       </Route>

      
//     </Routes>
//   </BrowserRouter>,
// );
