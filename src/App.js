
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { useState } from 'react';
import './App.css';
import Home from './pages/home/Home';
import About from './pages/about/About';
import Footer from './components/footer/Footer';
import Navbar from './components/navbar/Navbar';
import LoadingScreen from './components/loadingscreen/LoadingScreen';
import 'bootstrap-icons/font/bootstrap-icons.css';
import { CartProvider } from './context/CartContext';


import Products from './pages/products/Products';
import ProductDetail from './pages/productdetail/ProductDetail';
import EditProduct from './pages/editproduct/EditProduct';
import CreateProduct from './pages/createproduct/CreateProduct';
import Contact from './pages/contact/Contact';
import Cart from './pages/cart/Cart';

function App() {
  const [isLoading, setIsLoading] = useState(true);

  if (isLoading) {
    return <LoadingScreen onLoadingComplete={() => setIsLoading(false)} />;
  }

  return (
    <div className="App">
      <CartProvider>
        <BrowserRouter>
          <Navbar />
          <Routes>
            <Route path='/' element={<Home />} />
            <Route path='/about' element={<About />} />
            <Route path='/contact' element={<Contact />} />
            
            
            <Route path='/products' element={<Products />} />
            <Route path='/product/:id' element={<ProductDetail />} />
            <Route path='/editar/:id' element={<EditProduct />} />
            <Route path='/crear' element={<CreateProduct />} />
            <Route path='/carrito' element={<Cart />} />
          </Routes>
          <Footer />
        </BrowserRouter>
      </CartProvider>
    </div>
  );
}

export default App;