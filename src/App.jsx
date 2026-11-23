import { useEffect } from "react";
import { Route, Routes, useLocation } from "react-router-dom";
import StoreProvider from "./context/StoreContext";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import CartDrawer from "./components/CartDrawer";
import WishlistDrawer from "./components/WishlistDrawer";
import QuickView from "./components/ui/QuickView";
import Toasts from "./components/ui/Toasts";
import BackToTop from "./components/ui/BackToTop";
import Home from "./page/Home";
import Shop from "./components/shop/Shop";
import Service from "./components/service/Service";
import ContentAbout from "./components/about/ContentAbout";
import Contact from "./components/contact/Contact";
import Login from "./page/Login";
import Register from "./page/Register";
import ProductDetail from "./page/ProductDetail";
import Checkout from "./page/Checkout";
import Legal from "./page/Legal";
import NotFound from "./page/NotFound";

const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [pathname]);
  return null;
};

const App = () => {
  const location = useLocation();
  const isAuthPage =
    location.pathname === "/login" || location.pathname === "/register";

  return (
    <StoreProvider>
      <ScrollToTop />
      {!isAuthPage && <Navbar />}
      <main key={location.pathname} className="page-enter min-h-screen">
        <Routes location={location}>
          <Route path="/" element={<Home />} />
          <Route path="/shop" element={<Shop />} />
          <Route path="/product/:id" element={<ProductDetail />} />
          <Route path="/checkout" element={<Checkout />} />
          <Route path="/service" element={<Service />} />
          <Route path="/about" element={<ContentAbout />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/terms" element={<Legal variant="terms" />} />
          <Route path="/privacy" element={<Legal variant="privacy" />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      {!isAuthPage && <Footer />}
      <CartDrawer />
      <WishlistDrawer />
      <QuickView />
      <Toasts />
      {!isAuthPage && <BackToTop />}
    </StoreProvider>
  );
};

export default App;
