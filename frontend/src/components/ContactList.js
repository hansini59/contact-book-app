import React from 'react';
import ContactCard from './ContactCard';

function ContactList({ contacts, deleteContact }) {
  return (
    <div className="contact-list">
      <div className="list-header">
        <h2>My Contacts</h2>
        <span className="total-contacts">{contacts.length} total</span>
      </div>
      {contacts.length === 0 ? (
        <p className="no-contacts">No contacts to display.</p>
      ) : (
        <div className="cards-container">
          {contacts.map((contact) => (
            <ContactCard key={contact.id} contact={contact} deleteContact={deleteContact} />
          ))}
        </div>
      )}
    </div>
  );
}

export default ContactList;