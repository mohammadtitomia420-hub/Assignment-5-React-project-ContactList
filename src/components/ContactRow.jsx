import React, { useState } from "react";
import ContactDetailsModal from "./ContactDetailsModal";
import EditContactModal from "./EditContactModal";

const ContactRow = ({ contact, setContacts, contacts }) => {
  const [showDetails, setShowDetails] = useState(false);
  const [showEdit, setShowEdit] = useState(false);

  const handleDelete = () => {
    if (window.confirm("Are you sure?")) {
      fetch(`https://assignment5-backend-react.onrender.com/contacts/${contact.id}`, {
        method: "DELETE",
      }).then(() => {
        setContacts(contacts.filter((c) => c.id !== contact.id));
      });
    }
  };

  return (
    <>
      <tr>
        <td>{contact.id}</td>
        <td>{contact.firstName}</td>
        <td>{contact.lastName}</td>
        <td>{contact.email}</td>
        <td>{contact.phone}</td>
        <td>
          <button className="btn btn-sm btn-outline-info me-1" onClick={() => setShowDetails(true)}>
            <i className="fa fa-eye"></i>
          Show</button>
          <button className="btn btn-sm btn-outline-secondary me-1" onClick={() => setShowEdit(true)}>
            Edit<i className="fa fa-edit"></i>
          </button>
          <button className="btn btn-sm btn-outline-danger" onClick={handleDelete}>
           Delete <i className="fa fa-times"></i>
          </button>
        </td>
      </tr>

      {showDetails && <ContactDetailsModal contact={contact} onClose={() => setShowDetails(false)} />}
      {showEdit && (
        <EditContactModal
          contact={contact}
          onClose={() => setShowEdit(false)}
          contacts={contacts}
          setContacts={setContacts}
        />
      )}
    </>
  );
};

export default ContactRow;
