import React, { useEffect, useState } from "react";
import ContactRow from "./ContactRow";
import { Link } from "react-router-dom";

const ContactList = () => {
  const [contacts, setContacts] = useState([]);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("default");

  useEffect(() => {
    fetch("https://assignment5-backend-react.onrender.com/contacts")
      .then((res) => res.json())
      .then((data) => setContacts(data));
  }, []);

  const handleSearch = (e) => setSearch(e.target.value);

  const filteredContacts = contacts
    .filter(
      (c) =>
        c.firstName.toLowerCase().includes(search.toLowerCase()) ||
        c.lastName.toLowerCase().includes(search.toLowerCase()) ||
        c.email.toLowerCase().includes(search.toLowerCase()) ||
        c.phone.toLowerCase().includes(search.toLowerCase())
    )
    .sort((a, b) => {
      if (filter === "1") return a.firstName.localeCompare(b.firstName);
      if (filter === "2") return a.lastName.localeCompare(b.lastName);
      if (filter === "3") return a.id - b.id;
      return 0;
    });

  return (
    <main className="py-5">
      <div className="container">
        <div className="row">
          <div className="col-md-12">
            <div className="card">
              <div className="card-header d-flex justify-content-between align-items-center">
                <h2>All Contacts</h2>
                <div className="input-group w-50">
                  <input
                    type="text"
                    className="form-control"
                    placeholder="Search contact"
                    value={search}
                    onChange={handleSearch}
                  />
                </div>
                <div>
                  <Link to="/add" className="btn btn-success">
                    <i className="fa fa-plus-circle"></i> Add New
                  </Link>
                </div>
              </div>
              <div className="d-flex justify-content-between align-items-center p-3">
                <div className="fs-5">
                  <i className="fa fa-filter text-success"></i> Filter
                </div>
                <select
                  className="form-select w-auto"
                  value={filter}
                  onChange={(e) => setFilter(e.target.value)}
                >
                  <option value="default">Default</option>
                  <option value="1">First Name (A → Z)</option>
                  <option value="2">Last Name (A → Z)</option>
                  <option value="3">Oldest To First</option>
                </select>
              </div>
              <div className="card-body">
                {filteredContacts.length > 0 ? (
                  <table className="table table-striped table-hover">
                    <thead>
                      <tr>
                        <th>#</th>
                        <th>First Name</th>
                        <th>Last Name</th>
                        <th>Email</th>
                        <th>Phone</th>
                        <th>Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {filteredContacts.map((contact) => (
                        <ContactRow
                          key={contact.id}
                          contact={contact}
                          setContacts={setContacts}
                          contacts={contacts}
                        />
                      ))}
                    </tbody>
                  </table>
                ) : (
                  <p className="text-center">No Contact Information</p>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
};

export default ContactList;
