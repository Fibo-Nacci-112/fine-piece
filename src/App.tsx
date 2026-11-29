
import './App.css';
import './components/components.css'
import { BrowserRouter, Routes, Route, Link } from "react-router";
import Home from './pages/Home.tsx'

function App() {

  return (
    <>
    <BrowserRouter>
      <nav>
        <Link to="/">Home</Link>
        <Link to="/products">Products</Link>
        <Link to="/contact">Contact</Link>
      </nav>

      <Routes>
        <Route path="/" element={<Home />} />
        {/* <Route path="/products" element={<Products />} />
        <Route path="/Contact" element={<Contact />} />
        <Route path="*" element={<NotFound />} /> */}
      </Routes>
    </BrowserRouter>
    </>
  )
}

export default App;
