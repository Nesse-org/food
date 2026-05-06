import React from 'react';
import styles from './Cards.module.css'
const Cards = () => {

    
    const categories = [
        { id: 1, name: 'Cake & Milk', items: 11, img: '/burger.png', bg: '#f2fce4' },
        { id: 2, name: 'Organic Kiwi', items: 6, img: '/Kiwi.png', bg: '#fffceb' },
        { id: 3, name: 'Peach', items: 6, img: '/Hurma.png', bg: '#ecffec' },
        { id: 4, name: 'Red Apple', items: 10, img: '/Olma.png', bg: '#feefea' },
        { id: 5, name: 'Snacks', items: 11, img: '/yagoda.png', bg: '#fff3eb' }, // Rasmingiz nomiga qarab
        { id: 6, name: 'Vegetables', items: 6, img: '/karam.png', bg: '#fff3ff' },
        { id: 7, name: 'Strawberry', items: 10, img: '/qulpne.png', bg: '#f2fce4' },
        { id: 8, name: 'Black plum', items: 10, img: '/qulpney.png', bg: '#fffceb' },
        { id: 9, name: 'Custard apple', items: 10, img: '/choy.png', bg: '#f2fce4' },
        { id: 10, name: 'Coffe & Tea', items: 11, img: '/choy2.png', bg: '#feefea' },
      ];

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h2 className={styles.title}>Featured Categories</h2>
        <ul className={styles.nav}>
          <li>Cake & Milk</li>
          <li>Coffees & Teas</li>
          <li>Pet Foods</li>
          <li>Vegetables</li>
        </ul>
      </div>

      <div className={styles.grid}>
        {categories.map((item) => (
          <div 
            key={item.id} 
            className={styles.card} 
            style={{ backgroundColor: item.bg }}
          >
            <div className={styles.imgWrapper}>
              <img src={item.img} alt={item.name} />
            </div>
            <h4 className={styles.name}>{item.name}</h4>
            <p className={styles.count}>{item.items} items</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Cards;