import React from 'react';
import { products } from '../data/products';

const Inventory = () => {
  return (
    <div className="inventory">
      <div className="page-header">
        <h2>Inventory</h2>
      </div>
      <div className="inventory-list">
        {products.map(product => (
          <div key={product.id} className="inventory-item">
            <h3>{product.name}</h3>
            <p>Stock: {product.stock}</p>
            <p>Price: ${product.price}</p>
            <span className={product.stock < 10 ? 'low-stock' : 'in-stock'}>
              {product.stock < 10 ? 'Low Stock' : 'In Stock'}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Inventory;