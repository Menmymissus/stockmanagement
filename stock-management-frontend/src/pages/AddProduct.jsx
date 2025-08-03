import { useState } from 'react';

function AddProduct() {
  const [form, setForm] = useState({
    name: '',
    price: '',
    stock: '',
    category: '',
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
  e.preventDefault();

  const res = await fetch('http://127.0.0.1:5000/api/products', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(form),
  });

  if (res.ok) {
    alert("Product added!");
    setForm({ name: '', price: '', stock: '' });
  } else {
    alert("Failed to add product.");
  }
};

  return (
    <form onSubmit={handleSubmit} className="max-w-md mx-auto bg-white p-6 rounded shadow">
      <h2 className="text-xl font-semibold mb-4">Add New Product</h2>
      
      <input
        type="text"
        name="name"
        value={form.name}
        onChange={handleChange}
        placeholder="Product Name"
        className="w-full mb-4 p-2 border rounded"
        required
      />
      
      <input
        type="number"
        name="price"
        value={form.price}
        onChange={handleChange}
        placeholder="Price"
        className="w-full mb-4 p-2 border rounded"
        required
      />
      
      <input
        type="number"
        name="stock"
        value={form.stock}
        onChange={handleChange}
        placeholder="Stock Quantity"
        className="w-full mb-4 p-2 border rounded"
        required
      />

      {/* Category Dropdown */}
      <select
        name="category"
        value={form.category}
        onChange={handleChange}
        className="w-full mb-4 p-2 border rounded"
        required
      >
        <option value="">Select Category</option>
        <option value="Shirts">Shirts</option>
        <option value="Pants">Pants</option>
        <option value="Jackets">Jackets</option>
        <option value="Accessories">Accessories</option>
      </select>

      
      <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded">
        Add Product
      </button>
    </form>
  );
}

export default AddProduct;
