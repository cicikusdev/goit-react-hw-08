import React from 'react';
import styles from './Home.module.css';

const Home = () => {
  return (
    <div className={styles.container}>
      <h1 className={styles.title}>Welcome to Contact Book</h1>
      <p className={styles.description}>
        Manage your contacts efficiently with our modern contact management system.
      </p>
    </div>
  );
};

export default Home;
