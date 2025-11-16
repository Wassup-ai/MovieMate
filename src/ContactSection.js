import React, { useEffect, useRef } from "react";
import styles from "./ContactSection.module.css";
import {
  FaEnvelope,
  FaPhone,
  FaMapMarkerAlt,
  FaTwitter,
  FaGithub,
  FaLinkedin,
  FaFacebook
} from "react-icons/fa";

const ContactSection = () => {
  const sectionRef = useRef(null);

useEffect(() => {
  const section = sectionRef.current;

  const parts = section.querySelectorAll("[class*='part']");


  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          parts.forEach((el, i) => {
            el.style.transitionDelay = `${i * 0.18}s`;
            el.classList.add(styles.show);
          });
        } else {
          parts.forEach((el) => {
            el.classList.remove(styles.show);
            el.style.transitionDelay = "0s";
          });
        }
      });
    },
    { threshold: 0.25 }
  );

  observer.observe(section);

  return () => observer.disconnect();
}, []);

  return (
    <section id="contact" ref={sectionRef} className={styles.contactSection}>
      <div className={styles.container}>

        {/* PART 1 — Header */}
        <div className={`${styles.sectionHeader} ${styles.part1}`}>
          <h2 className={styles.subTitle}>Get in Touch</h2>
          <h1 className={styles.title}>Contact Us</h1>
          <p className={styles.headerText}>
            Have a question or want to work together? Fill out the form below or send us a message.
          </p>
        </div>

        <div className={styles.contactGrid}>

          {/* PART 2 — Form */}
          <div className={`${styles.contactForm} ${styles.part2}`}>
            <form>
              <div className={styles.inputGroup}>
                <label htmlFor="name">Name</label>
                <input type="text" id="name" placeholder="Enter your name" required />
              </div>

              <div className={styles.inputGroup}>
                <label htmlFor="email">Email</label>
                <input type="email" id="email" placeholder="Enter your email" required />
              </div>

              <div className={styles.inputGroup}>
                <label htmlFor="message">Message</label>
                <textarea id="message" rows="5" placeholder="Your message..." required></textarea>
              </div>

              <button type="submit" className={styles.submitBtn}>
                Send Message
              </button>
            </form>
          </div>

          {/* PART 3 — Contact Info */}
          <div className={`${styles.contactInfo} ${styles.part3}`}>
            <div className={styles.infoBlock}>
              <h2>Contact Information</h2><br></br>
              <p><FaEnvelope className={styles.infoIcon} /> hello@moviemate.com</p>
              <p><FaPhone className={styles.infoIcon} /> +1 (555) 123-4567</p>
              <p><FaMapMarkerAlt className={styles.infoIcon} /> 123 Movie Lane, Hollywood, CA</p>
            </div>

            <div className={styles.extraBlock}>
              <h2>Online Hours</h2>
              <ul>
                <li><span>Mon - Fri:</span> 9:00 AM – 6:00 PM</li>
                <li><span>Saturday:</span> 10:00 AM – 4:00 PM</li>
                <li><span>Sunday:</span> Closed</li>
              </ul>
            </div>

            <div className={styles.socialsBlock}>
              <h2 className={styles.center}>Follow Us</h2>
              <div className={styles.socialIcons}>
                <a href="http://www.twitter.com"><FaTwitter /></a>
                <a href="http://www.github.com"><FaGithub /></a>
                <a href="http://www.linkedin.com"><FaLinkedin /></a>
                <a href="http://www.facebook.com"><FaFacebook /></a>
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
