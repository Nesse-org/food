import React from 'react';
import styles from './Baner.module.css'
const Baner = () => {
  const bannerData = [
    {
      id: 1,
      title: 'Everyday Fresh & Clean with Our Products',
      img: '/onion.png', 
      bgColor: '#F0E8D5',
      btnText: 'Shop Now'
    },
    {
      id: 2,
      title: 'Make your Breakfast Healthy and Easy',
      img: '/juice.png', 
      bgColor: '#F3E8E8',
      btnText: 'Shop Now'
    },
    {
      id: 3,
      title: 'The best Organic Products Online',
      img: '/vegetables.png', 
      bgColor: '#E7EAF3',
      btnText: 'Shop Now'
    }
  ];

  return (
    <div className={styles.container}>
      <div className={styles.bannerWrapper}>
        {bannerData.map((item) => (
          <div 
            key={item.id} 
            className={styles.bannerCard} 
            style={{ backgroundColor: item.bgColor }}
          >
            <div className={styles.textContent}>
              <h1 className={styles.title}>{item.title}</h1>
              <button className={styles.shopBtn}>
                {item.btnText} <span className={styles.arrow}>→</span>
              </button>
            </div>
            <div className={styles.imageBox}>
              <img src={item.img} alt="products" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Baner;