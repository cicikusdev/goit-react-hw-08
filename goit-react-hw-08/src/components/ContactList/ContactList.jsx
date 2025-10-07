import React from 'react';
import { useSelector } from 'react-redux';
import { selectFilteredContacts, selectIsLoading } from '../../redux/contacts/selectors';
import Contact from '../Contact/Contact';
import styles from './ContactList.module.css';

const ContactList = () => {
  const contacts = useSelector(selectFilteredContacts);
  const isLoading = useSelector(selectIsLoading);

  if (isLoading) {
    return <div className={styles.loading}>Loading contacts...</div>;
  }

  if (contacts.length === 0) {
    return <div className={styles.empty}>No contacts found</div>;
  }

  return (
    <div className={styles.container}>
      <h2 className={styles.title}>Contacts ({contacts.length})</h2>
      <ul className={styles.list}>
        {contacts.map(contact => (
          <Contact key={contact.id} contact={contact} />
        ))}
      </ul>
    </div>
  );
};

export default ContactList;
