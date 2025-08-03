// import clothes from '../assets/images/clothes.jpg';
// import { useCart } from '../context/CartContext';
// import { ShoppingCart } from 'lucide-react';

// function ProductCard({ product }) {
//   const { name, price, stock, category } = product;
//   const { addToCart } = useCart();

//   return (
//     <div className="border rounded-lg shadow-sm p-4 hover:shadow-md active:shadow-lg active:scale-95 transition-all duration-200 cursor-pointer">
//       <img 
//         src={clothes}
//         alt={clothes}
//         className='w-full h-48 object-cover rounded mb-4'
//       />
//       <h3 className="text-lg font-semibold">{name}</h3>
//       <p className="text-sm text-gray-500 mb-1 italic">{category}</p>
//       <p className="text-orange-600 font-bold text-lg">Price: Rs. {price}</p>
//       <p className={stock <= 0 ? "text-red-600 font-bold" : "text-gray-500 text-sm mb-2"}>
//         Stock: {stock}
//       </p>
//       <button
//         onClick={() => addToCart(product)}
//         className="mt-3 bg-orange-500 text-white py-2 px-4 rounded-full hover:bg-orange-600 active:bg-orange-700 active:scale-95 transition-all duration-150"
//       >
//        <ShoppingCart />
//       </button>
//     </div>
//   );
// }

// export default ProductCard;
import clothes from '../assets/images/clothes.jpg';
import { useCart } from '../context/CartContext';
import { ShoppingCart } from 'lucide-react';

function ProductCard({ product }) {
  const { name, price, stock, category } = product;
  const { addToCart } = useCart();

  return (
    <div className="border rounded-lg shadow-sm p-4 hover:shadow-md active:shadow-lg active:scale-95 transition-all duration-200 cursor-pointer">
      <img 
        src={clothes}
        alt={clothes}
        className='w-full h-48 object-cover rounded mb-4'
      />
      
      {/* Content Container - Now horizontal layout */}
      <div className="flex items-center justify-between gap-4">
        {/* Product Info - Left Side */}
        <div className="flex-1">
          <h3 className="text-lg font-semibold">{name}</h3>
          <p className="text-sm text-gray-500 mb-1 italic">{category}</p>
          <p className="text-orange-600 font-bold text-lg">Price: Rs. {price}</p>
          <p className={stock <= 0 ? "text-red-600 font-bold" : "text-gray-500 text-sm"}>
            Stock: {stock}
          </p>
        </div>
        
        {/* Cart Button - Right Side */}
        <div className="flex-shrink-0">
          <button
            onClick={() => addToCart(product)}
            className="bg-orange-500 text-white p-3 rounded-full hover:bg-orange-600 active:bg-orange-700 active:scale-95 transition-all duration-150"
          >
            <ShoppingCart size={20} />
          </button>
        </div>
      </div>
    </div>
  );
}

export default ProductCard;