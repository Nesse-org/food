import React from 'react'
import styles from './Banner.module.css'
import Image from 'next/image'

const Banner = () => {
  return (
    <div className={styles.hero}>
      <div className={styles.container}>
        
        <div className={styles.content}>
          <h1>Fresh Vegetables Big discount</h1>
          <p>Save up to 50% off on your first order</p>
          
          <div className={styles.subscribe}>
            <input type="email" placeholder="Your email address" />
            <button>Subscribe</button>
          </div>
        </div>



      </div>
    </div>
  )
}

export default Banner
