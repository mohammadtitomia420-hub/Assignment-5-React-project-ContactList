import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const AddContact = () => {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    address: "",
  });

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    fetch("https://assignment5-backend-react.onrender.com/contacts", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    }).then(() => navigate("/"));
  };

  return (
    <main className="py-5">
      <div className="container">
        <div className="row justify-content-md-center">
          <div className="col-md-8">
            <div className="card">
              <div className="card-header card-title">
                <strong>Add New Contact</strong>
              </div>
              <div className="card-body">
                <form onSubmit={handleSubmit}>
                  {["firstName","lastName","email","phone","address"].map((field) => (
                    <div className="form-group row mb-3" key={field}>
                      <label className="col-md-3 col-form-label">{field.charAt(0).toUpperCase() + field.slice(1)}</label>
                      <div className="col-md-9">
                        {field === "address" ? (
                          <textarea className="form-control" rows="3" name={field} value={form[field]} onChange={handleChange} />
                        ) : (
                          <input className="form-control" name={field} value={form[field]} onChange={handleChange} />
                        )}
                      </div>
                    </div>
                  ))}
                  <div className="form-group row mb-0">
                    <div className="col-md-9 offset-md-3">
                      <button className="btn btn-primary me-2" type="submit">Save</button>
                      <button className="btn btn-outline-secondary" type="button" onClick={() => navigate("/")}>Cancel</button>
                    </div>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
};

export default AddContact;
