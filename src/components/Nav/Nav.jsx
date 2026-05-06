import React from 'react'
import Link from 'next/link'
import styles from '@/components/Nav/Nav.module.css'

const Nav = () => {
  return (
    <nav>
      <div className={styles.topbar}>
        <div className={styles.left}>
          <Link href="/about">About Us</Link>
          <Link href="/account">My Account</Link>
          <Link href="/wishlist">Wishlist</Link>
          <Link href="/tracking">Order Tracking</Link>
        </div>

        <div className={styles.center}>
          100% Secure delivery without contacting the courier
        </div>

        <div className={styles.right}>
          <span>
            Need help? Call Us:{" "}
            <a href="tel:+1800900122" className={styles.phone}>
              +1800900122
            </a>
          </span>

          <select className={styles.select}>
            <option>English</option>
            <option>UZ</option>
          </select>
        </div>
      </div>

      <div className={styles.navbar}>
        <div className={styles.container}>
          <div className={styles.navTop}>
            <div className={styles.logo}>
              <Link href="/">Nest</Link>
            </div>

            <div className={styles.searchBox}>
              <input type="text" placeholder="Search for products..." />
              <button>Search</button>
            </div>

            <div className={styles.actions}>
              <span>Become Vendor</span>
              <span>Compare</span>
              <Link href="/wishlist">Wishlist</Link>
              <Link href="/cart">Cart</Link>
              <Link href="/account">Account</Link>
            </div>
          </div>

          <div className={styles.navBottom}>
            <div className={styles.categoryBtn}>
              Browse All Categories
            </div>

            <div className={styles.menu}>
              <Link href="/">Home</Link>
              
              <Link href="/about">About</Link>
              
              <Link href="/shop">Shop</Link>
              <Link href="/vendors">Vendors</Link>
              <Link href="/mega-menu">Mega Menu</Link>
              <Link href="/blog">Blog</Link>
              <Link href="/pages">Pages</Link>
              <Link href="/contact">Contact</Link>
            </div>

            <div className={styles.phone}>
              1900888123
            </div>
          </div>
        </div>
      </div>
    </nav>
  )
}

export default Nav