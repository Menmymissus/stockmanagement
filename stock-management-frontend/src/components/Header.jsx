// import { Link } from 'react-router-dom';

// function Header() {
//   return (
//     <header className="bg-gradient-to-r from-orange-500 to-orange-600 text-white shadow-lg">
//       <div className="container mx-auto px-6 py-4">
//         <div className="flex justify-between items-center">
//           <div className="flex items-center space-x-3">
//             <div className="w-8 h-8 bg-white bg-opacity-20 rounded-lg flex items-center justify-center">
//               <span className="text-lg font-bold">📦</span>
//             </div>
//             <h1 className="text-2xl font-bold tracking-tight">Stock Manager</h1>
//           </div>
          
//           <nav className="flex space-x-1">
//             <Link 
//               to="/" 
//               className="px-4 py-2 rounded-lg text-white hover:bg-black hover:bg-opacity-10 transition-all duration-200 font-medium"
//             >
//               Dashboard
//             </Link>
//             <Link 
//               to="/add" 
//               className="px-4 py-2 rounded-lg text-white hover:bg-black hover:bg-opacity-20 transition-all duration-200 font-medium"
//             >
//               Add Product
//             </Link>
//             <Link 
//               to="/cart" 
//               className="px-4 py-2 rounded-lg text-white hover:bg-black hover:bg-opacity-20 transition-all duration-200 font-medium"
//             >
//               Cart
//             </Link>
//           </nav>
//         </div>
//       </div>
//     </header>
//   );
// }

// export default Header;
import { Link } from 'react-router-dom';
import { useState } from 'react';

function Header() {
  const [search, setSearch] = useState('');

  const handleSearch = (e) => {
    e.preventDefault();
    console.log('Searching for:', search);
    // TODO: Add your product filtering or route logic here
  };

  return (
    <header className="bg-gradient-to-r from-orange-500 to-orange-600 text-white shadow-lg">
      <div className="container mx-auto px-6 py-4">
        <div className="flex flex-col md:flex-row md:justify-between md:items-center space-y-4 md:space-y-0">
          
          {/* Logo & Title */}
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 bg-white bg-opacity-20 rounded-lg flex items-center justify-center">
              <span className="text-lg font-bold">📦</span>
            </div>
            <h1 className="text-2xl font-bold tracking-tight">Stock Manager</h1>
          </div>

          {/* Search Bar */}
          <form onSubmit={handleSearch} className="bg-white rounded-md flex items-center w-full md:w-auto">
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search products..."
              className="px-4 py-2 rounded-l-lg text-black w-full md:w-64 focus:outline-none"
            />
            <button
              type="submit"
              className=" bg-opacity-20 px-4 py-2 rounded-r-lg hover:bg-opacity-30 transition"
            >
              🔍
            </button>
          </form>

          {/* Navigation */}
          <nav className="flex space-x-1">
            <Link
              to="/"
              className="px-4 py-2 rounded-lg text-white hover:bg-black hover:bg-opacity-10 transition-all duration-200 font-medium"
            >
              Dashboard
            </Link>
            <Link
              to="/add"
              className="px-4 py-2 rounded-lg text-white hover:bg-black hover:bg-opacity-20 transition-all duration-200 font-medium"
            >
              Add Product
            </Link>
            <Link
              to="/cart"
              className="px-4 py-2 rounded-lg text-white hover:bg-black hover:bg-opacity-20 transition-all duration-200 font-medium"
            >
              Cart
            </Link>
          </nav>
        </div>
      </div>
    </header>
  );
}

export default Header;
