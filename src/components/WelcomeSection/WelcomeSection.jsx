"use client"
import React from 'react';
import styles from './WelcomeSection.module.css';
import { FiArrowLeft, FiArrowRight } from 'react-icons/fi';

const welcomeData = {
  title: "Welcome to Nest",
  mainImg: "/about-main.png",
  paragraphs: [
    "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate id est laborum.",
    "Ius ferri velit sanctus cu, sed at soleat accusata. Dictas prompta et Ut placerat legendos interpre.Donec vitae sapien ut libero venenatis faucibus. Nullam quis ante Etiam sit amet orci eget. Quis commodo odio aenean sed adipiscing. Turpis massa tincidunt dui ut ornare lectus. Auctor elit sed vulputate mi sit amet. Commodo consequat. Duis aute irure dolor in reprehenderit in voluptate id est laborum."
  ],
  miniImages: [
    { id: 1, src: "/about-mini-1.png", alt: "Mini 1" },
    { id: 2, src: "/about-mini-2.png", alt: "Mini 2" },
    { id: 3, src: "/about-mini-3.png", alt: "Mini 3" }
  ]
};

const WelcomeSection = () => {
  return (
    <section className={styles.welcomeSection}>
      <div className={styles.container}>
        <div className={styles.grid}>
          
          <div className={styles.imageWrapper}>
            <img 
              src={welcomeData.mainImg} 
              alt={welcomeData.title} 
              className={styles.mainImg} 
            />
          </div>

          <div className={styles.content}>
            <h2 className={styles.title}>{welcomeData.title}</h2>
            {welcomeData.paragraphs.map((text, index) => (
              <p key={index} className={styles.description}>{text}</p>
            ))}

            <div className={styles.sliderWrapper}>
              <button className={`${styles.navBtn} ${styles.prev}`}>
                <FiArrowLeft />
              </button>
              
              <div className={styles.miniImages}>
                {welcomeData.miniImages.map((img) => (
                  <img key={img.id} src={img.src} alt={img.alt} />
                ))}
              </div>

              <button className={`${styles.navBtn} ${styles.next}`}>
                <FiArrowRight />
              </button>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default WelcomeSection;