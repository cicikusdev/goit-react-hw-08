import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { setStatusFilter } from '../../redux/filters/slice';
import { selectFilter } from '../../redux/filters/selectors';
import styles from './Filter.module.css';

const Filter = () => {
  const dispatch = useDispatch();
  const filter = useSelector(selectFilter);

  const handleChange = (e) => {
    dispatch(setStatusFilter(e.target.value));
  };

  return (
    <div className={styles.container}>
      <h3 className={styles.title}>Find contacts by name or number</h3>
      <input
        type="text"
        value={filter}
        onChange={handleChange}
        placeholder="Search contacts..."
        className={styles.input}
      />
    </div>
  );
};

export default Filter;
