"use client"
import React from 'react';
import styles from './Footer.module.css';
import { FaFacebookF, FaTwitter, FaInstagram, FaPinterestP } from 'react-icons/fa';
import { FiPhoneCall } from 'react-icons/fi';
import { IoLocationOutline, IoMailOutline, IoTimeOutline } from 'react-icons/io5';

const Footer = () => {
  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <div className={styles.topSection}>
          <div className={styles.infoCol}>
            <img src="/logo.png" alt="Nest" className={styles.logo} />
            <p className={styles.description}>Awesome grocery store website template</p>
            <ul className={styles.contactList}>
              <li><IoLocationOutline className={styles.iconGreen} /> <strong>Address:</strong> 5171 W Campbell Ave</li>
              <li><FiPhoneCall className={styles.iconGreen} /> <strong>Call Us:</strong> (+91)-540-025-124553</li>
              <li><IoMailOutline className={styles.iconGreen} /> <strong>Email:</strong> sale@Nest.com</li>
              <li><IoTimeOutline className={styles.iconGreen} /> <strong>Hours:</strong> 10:00 - 18:00, Mon - Sat</li>
            </ul>
          </div>

          <div className={styles.linksCol}>
            <h4>Company</h4>
            <ul>
              <li>About Us</li>
              <li>Delivery Information</li>
              <li>Privacy Policy</li>
              <li>Terms & Conditions</li>
            </ul>
          </div>

          <div className={styles.linksCol}>
            <h4>Account</h4>
            <ul>
              <li>Sign In</li>
              <li>View Cart</li>
              <li>My Wishlist</li>
              <li>Track My Order</li>
            </ul>
          </div>

          <div className={styles.linksCol}>
            <h4>Corporate</h4>
            <ul>
              <li>Become a Vendor</li>
              <li>Affiliate Program</li>
              <li>Farm Business</li>
              <li>Farm Careers</li>
            </ul>
          </div>

          <div className={styles.linksCol}>
            <h4>Popular</h4>
            <ul>
              <li>Milk & Flavoured Milk</li>
              <li>Butter and Margarine</li>
              <li>Eggs Substitutes</li>
              <li>Marmalades</li>
            </ul>
          </div>

          <div className={styles.installCol}>
            <h4>Install App</h4>
            <p>From App Store or Google Play</p>
            <div className={styles.appButtons}>
              <img src="https://upload.wikimedia.org/wikipedia/commons/7/78/Google_Play_Store_badge_EN.svg" alt="Google Play" />
              <img src="https://upload.wikimedia.org/wikipedia/commons/3/3c/Download_on_the_App_Store_Badge.svg" alt="App Store" />
            </div>
            <p>Secured Payment Gateways</p>
            <img src="https://raw.githubusercontent.com/creativetimofficial/public-assets/master/logos/card-stack.png" alt="Payments" className={styles.payments} />
          </div>
        </div>

        <hr className={styles.hr} />

        <div className={styles.bottomSection}>
          <p>© 2026, Nest - Ecommerce Template. All rights reserved</p>
          
          <div className={styles.hotlines}>
            <div className={styles.phoneBox}>
              <FiPhoneCall className={styles.largePhoneIcon} />
              <div>
                <p className={styles.phoneNumber}>1900-6666</p>
                <p className={styles.phoneLabel}>Working 8:00 - 22:00</p>
              </div>
            </div>
            <div className={styles.phoneBox}>
              <FiPhoneCall className={styles.largePhoneIcon} />
              <div>
                <p className={styles.phoneNumber}>1900-8888</p>
                <p className={styles.phoneLabel}>24/7 Support Center</p>
              </div>
            </div>
          </div>

          <div className={styles.socials}>
            <div className={styles.followUs}>
              <strong>Follow Us</strong>
              <div className={styles.socialIcons}>
                <span className={styles.socialIcon}><FaFacebookF /></span>
                <span className={styles.socialIcon}><FaTwitter /></span>
                <span className={styles.socialIcon}><FaInstagram /></span>
                <span className={styles.socialIcon}><FaPinterestP /></span>
              </div>
            </div>
            <p>Up to 15% discount on your first subscribe</p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;