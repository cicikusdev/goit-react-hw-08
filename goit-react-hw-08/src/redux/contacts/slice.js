import { createSlice } from '@reduxjs/toolkit';
import { fetchContacts } from './operations';

const initialState = {
  items: [],
  isLoading: false,
  error: null,
};

const contactsSlice = createSlice({
  name: 'contacts',
  initialState,
  reducers: {
    setContacts: (state, action) => {
      state.items = action.payload;
    },
    addContact: (state, action) => {
      state.items.push(action.payload);
    },
    deleteContact: (state, action) => {
      state.items = state.items.filter(contact => contact.id !== action.payload);
    },
    updateContact: (state, action) => {
      const index = state.items.findIndex(contact => contact.id === action.payload.id);
      if (index !== -1) {
        state.items[index] = action.payload;
      }
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchContacts.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchContacts.fulfilled, (state, action) => {
        state.isLoading = false;
        state.items = action.payload;
      })
      .addCase(fetchContacts.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload;
      })
      .addCase('contacts/addContact/pending', (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase('contacts/addContact/fulfilled', (state, action) => {
        state.isLoading = false;
        state.items.push(action.payload);
      })
      .addCase('contacts/addContact/rejected', (state, action) => {
        state.isLoading = false;
        state.error = action.payload;
      })
      .addCase('contacts/deleteContact/pending', (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase('contacts/deleteContact/fulfilled', (state, action) => {
        state.isLoading = false;
        state.items = state.items.filter(contact => contact.id !== action.payload);
      })
      .addCase('contacts/deleteContact/rejected', (state, action) => {
        state.isLoading = false;
        state.error = action.payload;
      })
      .addCase('auth/logout/fulfilled', (state) => {
        state.items = [];
        state.error = null;
        state.isLoading = false;
      });
  },
});

export const { setContacts, addContact, deleteContact, updateContact } = contactsSlice.actions;
export const contactsReducer = contactsSlice.reducer;
