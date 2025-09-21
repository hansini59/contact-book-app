import React, { useState } from 'react';
import ContactForm from './components/ContactForm';
import ContactList from './components/ContactList';
import './App.css';

function App() {
  const [contacts, setContacts] = useState([]);

  const addContact = (contact) => {
    setContacts([...contacts, { ...contact, id: Date.now() }]);
  };

  const deleteContact = (id) => {
    setContacts(contacts.filter(contact => contact.id !== id));
  };

  return (
    <div className="app-container">
      <div className="main-content">
        <h1 className="title">Contact Book</h1>
        <p className="subtitle">Organize and manage your contacts with ease. Add new contacts, view your directory, and keep everything in one place.</p>
        <ContactForm addContact={addContact} />
        <ContactList contacts={contacts} deleteContact={deleteContact} />
      </div>
    </div>
  );
}

export default App;