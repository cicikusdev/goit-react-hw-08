import React from 'react';
import { useDispatch } from 'react-redux';
import { Formik, Form, Field, ErrorMessage } from 'formik';
import * as Yup from 'yup';
import { addContact } from '../../redux/contacts/operations';
import styles from './ContactForm.module.css';

const ContactForm = () => {
  const dispatch = useDispatch();

  const validationSchema = Yup.object({
    name: Yup.string()
      .min(2, 'Name must be at least 2 characters')
      .required('Name is required'),
    number: Yup.string()
      .min(3, 'Number must be at least 3 characters')
      .required('Number is required'),
  });

  const handleSubmit = (values, { resetForm }) => {
    dispatch(addContact(values));
    resetForm();
  };

  return (
    <div className={styles.container}>
      <h2 className={styles.title}>Add Contact</h2>
      <Formik
        initialValues={{ name: '', number: '' }}
        validationSchema={validationSchema}
        onSubmit={handleSubmit}
      >
        {({ isSubmitting }) => (
          <Form className={styles.form}>
            <div className={styles.field}>
              <Field
                type="text"
                name="name"
                placeholder="Name"
                className={styles.input}
              />
              <ErrorMessage name="name" component="div" className={styles.error} />
            </div>

            <div className={styles.field}>
              <Field
                type="tel"
                name="number"
                placeholder="Phone Number"
                className={styles.input}
              />
              <ErrorMessage name="number" component="div" className={styles.error} />
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className={styles.button}
            >
              {isSubmitting ? 'Adding...' : 'Add Contact'}
            </button>
          </Form>
        )}
      </Formik>
    </div>
  );
};

export default ContactForm;
