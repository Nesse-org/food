"use client"; 

import React, { useState } from 'react';
import styles from './DailyBestSells.module.css';


const productsData = [
  {
    id: 1,
    img: '/product-1.png', 
    name: 'Seeds of Change Organic Red Rice',
    category: 'Fresh Fruit',
    tag: '13%',
    tagBg: '#FD6E6E',
    price: 28.85,
    oldPrice: 32.8,
    rating: 2,
    sold: 108,
    total: 387,
  },
  {
    id: 2,
    img: '/product-2.png',
    name: "Angie's Sweet & Salty Kettle Corn",
    category: 'Baking material',
    tag: 'New',
    tagBg: '#3BB77E', 
    price: 48.85,
    oldPrice: 52.8,
    rating: 1,
    sold: 82,
    total: 83,
    isSecondBadge: true, 
  },
  {
    id: 3,
    img: '/product-3.png',
    name: 'Foster Farms Takeout Crispy Classic',
    category: 'Baking material',
    tag: '10%',
    tagBg: '#FD6E6E',
    price: 17.85,
    oldPrice: 19.8,
    rating: 0,
    sold: 60,
    total: 80,
  },
  {
    id: 4,
    img: '/product-6.png',
    name: 'Blue Almonds Lightly Salted Vegetables',
    category: 'Fresh Fruit',
    tag: 'Hot',
    tagBg: '#FD6E6E', 
    price: 23.85,
    oldPrice: 25.8,
    rating: 0,
    sold: 102,
    total: 262,
    isSecondBadge: true, 
  },
];

const categories = ['All', 'Deals Of the Day', 'Beauty', 'Bread & Juice', 'Drinks', 'Milks'];

const DailyBestSells = () => {
  const [offset, setOffset] = useState(0);

  const goLeft = () => {
    setOffset((prev) => {
      const newOffset = prev + 310; 
      return newOffset > 0 ? 0 : newOffset; 
    });
  };

  const goRight = () => {
    const cardWidthWithGap = 310; 
    const visibleCards = 3;
    const totalCards = productsData.length;
    
    const maxOffset = -( (totalCards - visibleCards) * cardWidthWithGap );

    setOffset((prev) => {
      const newOffset = prev - cardWidthWithGap;
      return newOffset < maxOffset ? prev : newOffset; 
    });
  };

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h2 className={styles.mainTitle}>Daily Best Sells</h2>
        
        <div className={styles.headerRight}>
          <div className={styles.arrows}>
            <button onClick={goLeft} className={styles.arrowBtn}>←</button>
            <button onClick={goRight} className={styles.arrowBtn}>→</button>
          </div>
          
          <ul className={styles.categoryTabs}>
            {categories.map((cat, index) => (
              <li key={cat} className={index === 0 ? styles.activeTab : ''}>
                {cat}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className={styles.mainContent}>
        <div className={styles.leftBanner}>
          <div className={styles.bannerText}>
            <h3>Bring nature into your home</h3>
          </div>
          <button className={styles.bannerBtn}>Shop Now →</button>
        </div>

        <div className={styles.carouselContainer}>
          <div 
            className={styles.gridTrack}
            style={{ transform: `translateX(${offset}px)` }}
          >
            {productsData.map((product) => {
              const progressPercentage = (product.sold / product.total) * 100;

              return (
                <div key={product.id} className={styles.card}>
                  <span 
                    className={styles.badge} 
                    style={{ backgroundColor: product.tagBg }}
                  >
                    {product.tag}
                  </span>

                  {product.isSecondBadge && (
                    <span 
                      className={`${styles.badge} ${product.id === 2 ? styles.badgeRed : styles.badgeGreen}`}
                    >
                      8%
                    </span>
                  )}

                  <div className={styles.imgWrapper}>
                    <img src={product.img} alt={product.name} />
                  </div>

                  <div className={styles.infoContent}>
                    <p className={styles.category}>{product.category}</p>
                    <h4 className={styles.name}>{product.name}</h4>
                    
                    <div className={styles.rating}>
                      {'★'.repeat(product.rating)}{'☆'.repeat(5 - product.rating)}
                      <span className={styles.ratingCount}>({product.rating})</span>
                    </div>
                    
                    <div className={styles.priceRow}>
                      <span className={styles.currentPrice}>${product.price}</span>
                      <span className={styles.oldPrice}>${product.oldPrice}</span>
                    </div>
                    
                    <div className={styles.progressContainer}>
                      <div className={styles.progressBar}>
                        <div 
                          className={styles.progressFill} 
                          style={{ width: `${progressPercentage}%` }}
                        ></div>
                      </div>
                      <div className={styles.progressText}>
                        <span>Sold: {product.sold}/{product.total}</span>
                        <span>{progressPercentage.toFixed(1)}%</span>
                      </div>
                    </div>
                  </div>

                  <button className={styles.addBtn}>
                    <span>🛒</span> Add to cart
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};

export default DailyBestSells;