import React from 'react';
import styles from './Footer.module.css';
import { FaTwitter, FaGithub, FaLinkedin } from 'react-icons/fa';

const Footer = () => {
  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        
        <div className={styles.footerContent}>
          <div className={styles.about}>
            <h3 className={styles.brand}>MovieMate</h3>
            <p>Discover and explore the world of cinema.</p>
          </div>

          <div className={styles.links}>
            <h4>Quick Links</h4>
            <ul>
              <li><a href="#home">Home</a></li>
              <li><a href="#movies">Movies</a></li>
              <li><a href="#contact">Contact</a></li>
            </ul>
          </div>

          <div className={styles.socials}>
            <h4>Follow Us</h4>
            <div className={styles.socialIcons}>
              <a href="https://twitter.com" target="_blank" rel="noopener noreferrer"><FaTwitter /></a>
              <a href="https://github.com" target="_blank" rel="noopener noreferrer"><FaGithub /></a>
              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer"><FaLinkedin /></a>
            </div>
          </div>
        </div>

        <p className={styles.copy}>
          © {new Date().getFullYear()} MovieMate. All rights reserved.
        </p>

      </div>
    </footer>
  );
};

export default Footer;
