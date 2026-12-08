import { BrowserRouter, Routes, Route } from 'react-router';
import Header from './components/Header';
import Footer from './components/Footer'
import Home from './pages/Home';
import './App.css';
import './components/components.css';

// import Products from './pages/Products';
// import Contact from './pages/Contact';
// import NotFound from './pages/NotFound';

function App() {
  return (
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <Header />

      <Routes>
        <Route path="/" element={<Home />} />
      </Routes>

      <Footer/>
    </BrowserRouter>
  );
}

export default App;