import ReactDOM from 'react-dom/client';
import {BrowserRouter, Routes, Route} from 'react-router-dom';
import Home from './pages/Home.jsx';
import About from './pages/About.jsx';
import Shop from './pages/Shop.jsx';
import Cart from './pages/Cart.jsx';
import FAQ from './pages/FAQ.jsx';
import Shipping from "./pages/Shipping";
import Privacy from "./pages/Privacy";
import Terms from "./pages/Terms";
import Boxes from "./pages/Boxes";  
import Gifts from "./pages/Gifts";
import { CartProvider } from './context/CartContext.jsx';

const App = () => {
  return (
    <BrowserRouter>
      <CartProvider>
        <Routes>
          <Route index element={<Home />} />
          <Route path='/about' element={<About />} />
          <Route path='/FAQ' element={<FAQ />} />
          <Route path='/shop' element={<Shop />} />
          <Route path='/cart' element={<Cart />} />
          <Route path="/shipping" element={<Shipping />} />
          <Route path="/privacy" element={<Privacy />} />
          <Route path="/terms" element={<Terms />} />
          <Route path="/boxes" element={<Boxes />} />
          <Route path="/gifts" element={<Gifts />} />
        </Routes>
      </CartProvider>
    </BrowserRouter>
  );
};

export default App;
