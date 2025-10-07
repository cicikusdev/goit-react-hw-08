import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { selectUser } from '../../redux/auth/selectors';
import { logOut } from '../../redux/auth/operations';
import styles from './UserMenu.module.css';

const UserMenu = () => {
  const user = useSelector(selectUser);
  const dispatch = useDispatch();

  const handleLogout = () => {
    dispatch(logOut());
  };

  return (
    <div className={styles.container}>
      <span className={styles.welcome}>Welcome, {user.name}!</span>
      <button className={styles.button} onClick={handleLogout}>
        Logout
      </button>
    </div>
  );
};

export default UserMenu;
