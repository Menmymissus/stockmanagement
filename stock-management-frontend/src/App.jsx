import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Dashboard from './pages/Dashboard';
import AddProduct from './pages/AddProduct';
import Footer from './components/Footer';
import CartPage from './pages/CartPage';
import LoginPage from './components/auth/LoginPage';

// function App() {
//   return (
//     <Router>
//       <div className="flex flex-col min-h-screen bg-white">
//         <Header />
//         <main className="flex-grow p-6">
//           <Routes>
//             <Route path="/login" element={<LoginPage />} />
//             <Route path="/" element={<Dashboard />} />
//             <Route path="/add" element={<AddProduct />} />
//             <Route path='/cart' element={<CartPage/>} />
//           </Routes>
//         </main>
//         <Footer/>
//       </div>
//     </Router>
//   );
// }
function App() {
  return (
    <Router>
      <div className="flex flex-col min-h-screen bg-white">
        <Routes>
          {/* Login route - no layout */}
          <Route path="/login" element={<LoginPage />} />
          
          {/* Authenticated routes - with layout */}
          <Route path="/*" element={
            <>
              <Header />
              <main className="flex-grow p-6">
                <Routes>
                  <Route path="/" element={<Dashboard />} />
                  <Route path="/add" element={<AddProduct />} />
                  <Route path="/cart" element={<CartPage />} />
                </Routes>
              </main>
              <Footer />
            </>
          } />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
