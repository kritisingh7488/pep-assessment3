import { useState, useEffect } from "react";

const products = [
  { name: "Laptop", price: 50000 },
  { name: "Mobile", price: 20000 },
  { name: "Tablet", price: 30000 },
  { name: "Headphones", price: 5000 },
  { name: "Smartwatch", price: 10000 }
];

function Product() {
  const [searchTerm, setSearchTerm] = useState("");
  const [filteredProducts, setFilteredProducts] = useState(products);

  useEffect(() => {
     const filtered = products.filter(p => {
    return p.name.toLowerCase().includes(searchTerm.toLowerCase());
});

    setFilteredProducts(filtered);
  }, [searchTerm]);

  return (
    <div>
      <h2>Product Search</h2>

      <input
        type="text"
        placeholder="Search product..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
      />

      <ul>
        {filteredProducts.map((product, index) => (
          <li key={index}>
            {product.name} - ₹{product.price}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Product;
