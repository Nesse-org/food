"use client"
import React from 'react';
import { useState } from 'react';
import styles from './PopularProducts.module.css';

const productsData = [
  { id: 1, category: 'Baking material', name: 'Foster Farms Takeout Crispy Classic', price: 17.85, oldPrice: 19.8, brand: 'Country Crock', img: '/product-1.png', tag: '10%', tagBg: '#3BB77E' },
  { id: 2, category: 'Baking material', name: 'Organic Cage Grade A Large Eggs', price: 21.00, oldPrice: 24.0, brand: 'Hambger Hel', img: '/product-2.png', tag: '13%', tagBg: '#FD6E6E' },
  { id: 3, category: 'Baking material', name: 'Haagen Caramel Cone Ice Cream Boxed', price: 22.85, oldPrice: 24.8, brand: 'Hambger Hel', img: '/product-3.png', tag: '8%', tagBg: '#3BB77E' },
  { id: 4, category: 'Fresh Seafood', name: 'All Natural Style Chicken Meatballs', price: 23.00, oldPrice: 122.0, brand: 'Wonderful', img: '/product-4.png', tag: 'Sale', tagBg: '#67bcee' },
  { id: 5, category: 'Fresh Fruit', name: 'Blue Almonds Lightly Salted Vegetables', price: 23.85, oldPrice: 25.8, brand: 'Country Crock', img: '/product-5.png', tag: 'Hot', tagBg: '#3BB77E' },
  { id: 6, category: 'Fresh Seafood', name: "Gorton's Beer Battered Fish Fillets", price: 23.85, oldPrice: 25.8, brand: 'Hambger Hel', img: '/product-6.png', tag: '8%', tagBg: '#FDC040' },
  { id: 7, category: 'Fresh Fruit', name: 'Seeds of Change Organic Red Rice', price: 28.85, oldPrice: 32.8, brand: 'NestFood', img: '/product-7.png', tag: '13%', tagBg: '#3BB77E' },
  { id: 8, category: 'Baking material', name: 'Canada Dry Ginger Ale - 2 L Bottle', price: 32.85, oldPrice: 33.8, brand: 'Hambger Hel', img: '/product-8.png', tag: '3%', tagBg: '#67bcee' },
  { id: 9, category: 'Clothing & beauty', name: 'Encore Seafoods Stuffed Alaskan', price: 35.85, oldPrice: 37.8, brand: 'Hambger Hel', img: '/product-9.png', tag: '6%', tagBg: '#3BB77E' },
  { id: 10, category: 'Baking material', name: "Angie's Sweet & Salty Kettle Corn", price: 48.85, oldPrice: 52.8, brand: 'Country Crock', img: '/product-10.png', tag: 'New', tagBg: '#3BB77E' },
];

const categories = ['All', 'Milks & Dairies', 'Coffees & Teas', 'Pet Foods', 'Meats', 'Vegetables', 'Fruits'];

const PopularProducts = () => {
  const [activeTab, setActiveTab] = useState('All');

  const filteredProducts = activeTab === 'All' 
    ? productsData 
    : productsData.filter(item => item.category.includes(activeTab) || activeTab === 'All');

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h2 className={styles.mainTitle}>Popular Products</h2>
        <ul className={styles.filterList}>
          {categories.map(cat => (
            <li 
              key={cat} 
              className={activeTab === cat ? styles.active : ''}
              onClick={() => setActiveTab(cat)}
            >
              {cat}
            </li>
          ))}
        </ul>
      </div>

      <div className={styles.productGrid}>
        {filteredProducts.map(product => (
          <div key={product.id} className={styles.card}>
            {product.tag && (
              <span className={styles.badge} style={{backgroundColor: product.tagBg}}>
                {product.tag}
              </span>
            )}
            <div className={styles.imgWrapper}>
              <img src={product.img} alt={product.name} />
            </div>
            <p className={styles.catName}>{product.category}</p>
            <h4 className={styles.prodName}>{product.name}</h4>
            <div className={styles.rating}>
               <span className={styles.stars}>★★★★★</span>
               <span className={styles.ratingNum}>(4.0)</span>
            </div>
            <p className={styles.brand}>By <span>{product.brand}</span></p>
            
            <div className={styles.cardFooter}>
              <div className={styles.priceSection}>
                <span className={styles.currentPrice}>${product.price}</span>
                <span className={styles.oldPrice}>${product.oldPrice}</span>
              </div>
              <button className={styles.addBtn}>
                <span className={styles.plus}>+</span> Add
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default PopularProducts;