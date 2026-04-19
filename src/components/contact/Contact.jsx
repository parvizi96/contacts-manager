import React, { useState } from "react";
import style from "./contact.module.css";
import { Link } from "react-router-dom";
import { Eye, Pencil, Trash2 } from "lucide-react";
import { toast } from "react-toastify"; 
const Contact = ({ contact, groups, deleteContact }) => {
  const [showModal, setShowModal] = useState(false);

  const groupName = groups.find((g) => g.id === contact.group)?.name || "Unknown";

  // باز کردن modal حذف
  const openModal = () => setShowModal(true);


  const closeModal = () => setShowModal(false);

  // وقتی کاربر تأیید می‌کند
  const confirmDelete = () => {
    deleteContact(contact.id);
    toast.error("Contact Delete successfully!");
    closeModal();
  };

  return (
    <>
      <div className="col-md-6 col-lg-4">
        <div className={`card my-3 ${style.contactCard}`}>
          <div className="card-body">
            <div className="row align-items-center">
              
              <div className="col-4 text-center">
                <img
                  src={contact.photo || "/P(1).png"}
                  alt={contact.fullname}
                  className={style.avatar}
                />
              </div>

              <div className="col-8">
                <ul className={`list-group list-group-flush ${style.contactInfo}`}>
                  <li className="list-group-item">
                    <span>Name:</span> {contact.fullname}
                  </li>
                  <li className="list-group-item">
                    <span>Mobile:</span> {contact.mobile}
                  </li>
                  <li className="list-group-item">
                    <span>Email:</span> {contact.email}
                  </li>
                  <li className="list-group-item">
                    <span>Group:</span> {groupName}
                  </li>
                </ul>

                <div className={`mt-2 ${style.actions}`}>
                  <Link className={`btn ${style.view}`} to={`/contacts/${contact.id}`}>
                  <Eye size={20} />
                  </Link>

                  <Link className={`btn ${style.edit}`} to={`/contacts/edit/${contact.id}`}>
                  <Pencil size={20} />
                  </Link>

                  <button
                    className={`btn ${style.delete}`}
                    onClick={openModal}
                  >
                    <Trash2 size={20 } />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Modal Bootstrap-style */}
      {showModal && (
        <div
          className="modal fade show"
          style={{ display: "block", backgroundColor: "rgba(0,0,0,0.5)" }}
        >
          <div className="modal-dialog modal-dialog-centered">
            <div className="modal-content">

              <div className="modal-header">
                <h5 className="modal-title text-danger">
                  Delete Contact
                </h5>
                <button
                  type="button"
                  className="btn-close"
                  onClick={closeModal}
                ></button>
              </div>

              <div className="modal-body text-center">
                <p>
                  Are you sure you want to delete <strong>{contact.fullname}</strong>?
                </p>
              </div>

              <div className="modal-footer justify-content-center">
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={closeModal}
                >
                  Cancel
                </button>
                <button
                  type="button"
                  className="btn btn-danger"
                  onClick={confirmDelete}
                >
                  <i className="fa fa-trash mx-1"></i> Yes, Delete
                </button>
              </div>

            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Contact;
