import React from "react";
import ReactDOM from "react-dom/client";
import { Provider } from "react-redux";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { PersistGate } from "redux-persist/integration/react";
import { persistor, store } from "./app/store.js";
import "./index.css";
import Layout from "./layout/Layout.jsx";
import About from "./pages/About.jsx";
import CartPage from "./pages/CartPage.jsx"; // 🆕
import CheckoutPage from "./pages/CheckoutPage.jsx";
import Contact from "./pages/Contact.jsx";
import NotFound from "./pages/NotFound.jsx";
import OrderTract from "./pages/OrderTract.jsx";
import ProductDetails from "./pages/ProductDetails.jsx";
import ProductsPage from "./pages/ProductsPage.jsx";
import { Toaster } from "react-hot-toast";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <Provider store={store}>
      <PersistGate loading={<div>Loading...</div>} persistor={persistor}>
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Layout />}>
              <Route index element={<ProductsPage />} />
              {/* <Route path="/products" element={<ProductsPage />} /> */}
              <Route path="/products/:id" element={<ProductDetails />} />
              <Route path="/checkout" element={<CheckoutPage />} />
              <Route path="/cart" element={<CartPage />} />
              <Route path="/about" element={<About />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/tractOrder" element={<OrderTract />} />
              <Route path="*" element={<NotFound />} />
            </Route>
          </Routes>
        </BrowserRouter>
        <Toaster />
      </PersistGate>
    </Provider>
  </React.StrictMode>
);
