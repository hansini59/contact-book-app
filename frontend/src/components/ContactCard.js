import React from 'react';

function ContactCard({ contact, deleteContact }) {
  const dateAdded = new Date(contact.id).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
  const timeAdded = new Date(contact.id).toLocaleTimeString("en-US", {
    hour: "2-digit",
    minute: "2-digit",
  });

  return (
    <div className="contact-card">
      <div className="contact-info">
        <div className="avatar">👤</div>
        <div className="details">
          <p className="full-name">{contact.fullName}</p>
          <p className="date-added">Added {dateAdded}, {timeAdded}</p>
          <a href={`mailto:${contact.email}`} className="email-link">
            {contact.email}
          </a>
          <p className="phone-number">{contact.phoneNumber}</p>
        </div>
      </div>
      <button onClick={() => deleteContact(contact.id)} className="delete-button">
        🗑️
      </button>
    </div>
  );
}

export default ContactCard;