
// import { useEffect, useState } from 'react';
// import ProductCard from '../components/ProductCard';

// function Dashboard() {
//   const [products, setProducts] = useState([]);

//   useEffect(() => {
//     fetch('http://127.0.0.1:5000/api/products')
//       .then(res => res.json())
//       .then(data => setProducts(data))
//       .catch(err => console.error('Error:', err));
//   }, []);

//   return (
//     <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-6 gap-4 ">
//       {products.map((product) => (
//         <ProductCard key={product.id} product={product} />
//       ))}
//     </div>
//   );
// }

// export default Dashboard;
import { useEffect, useState } from 'react';
import ProductCard from '../components/ProductCard';

function Dashboard() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetch('http://127.0.0.1:5000/api/products')
      .then(res => res.json())
      .then(data => setProducts(data))
      .catch(err => console.error('Error:', err));
  }, []);

  // Group products by category
  const groupedByCategory = products.reduce((groups, product) => {
    const category = product.category || 'Uncategorized';
    if (!groups[category]) {
      groups[category] = [];
    }
    groups[category].push(product);
    return groups;
  }, {});

  return (
    <div className="p-4 space-y-8">
      {Object.entries(groupedByCategory).map(([category, items]) => (
        <div key={category}>
          <h2 className="text-2xl font-bold mb-4 text-orange-600">{category}</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
            {items.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

export default Dashboard;