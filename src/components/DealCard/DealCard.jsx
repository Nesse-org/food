"use client"
import React, { useState, useEffect } from 'react';
import styles from './DealCard.module.css';
// import layer1 from '../../../public/layer1.png';
// import layer2 from '../../../public/layer2.png';
// import layer3 from '../../../public/layer3.png';
// import layer4 from '../../../public/layer4.png';


const productsData = [
  { id: 1, name: 'Foster Farms Takeout Crispy Classic', price: 17.85, oldPrice: 19.8, brand: 'Country Crock', img: '/layer1.png', deadline: "2026-12-31T23:59:59" },
  { id: 2, name: 'Organic Cage Grade A Large Eggs', price: 21.00, oldPrice: 24.0, brand: 'Hambger Hel', img: '/layer2.png', deadline: "2026-10-15T12:00:00" },
  { id: 3, name: 'Haagen Caramel Cone Ice Cream Boxed', price: 22.85, oldPrice: 24.8, brand: 'Hambger Hel', img: '/layer3.png', deadline: "2026-08-20T10:30:00" },
  { id: 4, name: 'All Natural Style Chicken Meatballs', price: 23.00, oldPrice: 122.0, brand: 'Wonderful', img: '/layer4.png', deadline: "2026-05-01T00:00:00" }
];

const DealCard = ({ item }) => {
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, mins: 0, secs: 0 });

  useEffect(() => {
    const timer = setInterval(() => {
      const target = new Date(item.deadline).getTime();
      const now = new Date().getTime();
      const gap = target - now;

      if (gap < 0) {
        clearInterval(timer);
      } else {
        setTimeLeft({
          days: Math.floor(gap / (1000 * 60 * 60 * 24)),
          hours: Math.floor((gap % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
          mins: Math.floor((gap % (1000 * 60 * 60)) / (1000 * 60)),
          secs: Math.floor((gap % (1000 * 60)) / 1000)
        });
      }
    }, 1000);
    return () => clearInterval(timer);
  }, [item.deadline]);

  return (
    <div className={styles.card}>
      <div 
        className={styles.imageBox} 
        style={{ backgroundImage: `url(/images/${item.img})` }}
      >
        <div className={styles.timer}>
          <div className={styles.timeUnit}><span>{timeLeft.days}</span> Days</div>
          <div className={styles.timeUnit}><span>{timeLeft.hours}</span> Hours</div>
          <div className={styles.timeUnit}><span>{timeLeft.mins}</span> Mins</div>
          <div className={styles.timeUnit}><span>{timeLeft.secs}</span> Secs</div>
        </div>
      </div>

      <div className={styles.details}>
        <h3 className={styles.title}>{item.name}</h3>
        <p className={styles.brand}>By <span>{item.brand}</span></p>
        <div className={styles.priceRow}>
          <div className={styles.prices}>
            <span className={styles.newPrice}>${item.price.toFixed(2)}</span>
            <span className={styles.oldPrice}>${item.oldPrice.toFixed(2)}</span>
          </div>
          <button className={styles.addBtn} onClick={() => alert("Added!")}>
            🛒 Add
          </button>
        </div>
      </div>
    </div>
  );
};

const DealsSection = () => {
  return (
    <section className={styles.wrapper}>
      <h2 className={styles.heading}>Deals Of The Day</h2>
      <div className={styles.grid}>
        {productsData.map(product => (
          <DealCard key={product.id} item={product} />
        ))}
      </div>
    </section>
  );
};

export default DealsSection;