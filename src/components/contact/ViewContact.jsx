import React, { useState, useEffect ,useContext } from "react";
import style from "./contact.module.css";
import { Link, useParams, useNavigate } from "react-router-dom";
import { toast } from "react-toastify"; 
import { getContact, getAllGroups } from "../../services/contactService";
import Spinner from "../Spiner";
import { ContactContext } from "../../context/contactContext";


const ViewContact = () => {
  const { contactId } = useParams();
  const navigate = useNavigate();

  const [showModal, setShowModal] = useState(false); // وضعیت نمایش مودال

  const{deleteContact}=useContext(ContactContext);

  const [state, setState] = useState({
    loading: false,
    contact: {},
    group: {},
    error: "",
  });

  useEffect(() => {
    const fetchData = async () => {
      try {
        setState((prev) => ({ ...prev, loading: true, error: "" }));
        const contactData = await getContact(contactId);
        const allGroups = await getAllGroups();

        const groupData =
          allGroups.find((g) => g.id === contactData.group) || {};

        setState((prev) => ({
          ...prev,
          loading: false,
          contact: contactData,
          group: groupData,
        }));
      } catch (err) {
        console.log(err);
        setState((prev) => ({
          ...prev,
          loading: false,
          error: "It's problem to fetch data",
        }));
      }
    };

    if (contactId) fetchData();
  }, [contactId]);

  const { loading, contact, group, error } = state;

  if (loading) return <Spinner />;
  if (error) return <p className="container text-danger">{error}</p>;
  if (!contact || !contact.id) return <p>Contact not found!</p>;

  const groupName = group?.name || "بدون گروه";
  const photoSrc = contact.photo && contact.photo.trim() !== "" ? contact.photo : "/P(1).png";

  // اجرای حذف
  const confirmDelete = async () => {
    try {
      await deleteContact(contactId);
      toast.error("Contact Delete successfully!");
      navigate("/contacts");
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <>
      <div className="container col-md-6 col-lg-4">
        <div className={`card my-3 ${style.contactCard}`}>
          <div className="card-body">
            <div className="row align-items-center">

              <div className="col-4 text-center">
                <img
                  src={photoSrc}
                  alt={contact.fullname}
                  className={style.avatar}
                />
              </div>

              <div className="col-8">
                <ul className={`list-group list-group-flush ${style.contactInfo}`}>
                  <li className="list-group-item"><span>Name:</span> {contact.fullname}</li>
                  <li className="list-group-item"><span>Mobile:</span> {contact.mobile}</li>
                  <li className="list-group-item"><span>Email:</span> {contact.email}</li>
                  <li className="list-group-item"><span>Group:</span> {groupName}</li>
                </ul>

                <div className={`mt-2 ${style.actions}`}>
                  <Link
                    to={`/contacts/edit/${contact.id}`}
                    className={`btn ${style.edit}`}
                  >
                    <i className="fa fa-edit"></i>
                  </Link>

                  <button
                    className={`btn ${style.delete}`}
                    onClick={() => setShowModal(true)}
                  >
                    <i className="fa fa-trash"></i>
                  </button>
                </div>

              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ----- Bootstrap Modal ----- */}
      {showModal && (
        <div
          className="modal fade show"
          style={{ display: "block", backgroundColor: "rgba(0,0,0,0.5)" }}
        >
          <div className="modal-dialog modal-dialog-centered">
            <div className="modal-content">

              <div className="modal-header">
                <h5 className="modal-title text-danger">Delete Contact</h5>
                  <button
                    type="button"
                    className="btn-close"
                    onClick={() => setShowModal(false)}
                  ></button>
              </div>

              <div className="modal-body text-center">
                <p>
                  Are you sure you want to delete
                  <strong> {contact.fullname}</strong>?
                </p>
              </div>

              <div className="modal-footer justify-content-center">
                <button
                  className="btn btn-secondary"
                  onClick={() => setShowModal(false)}
                >
                  Cancel
                </button>
                <button
                  className="btn btn-danger"
                  onClick={confirmDelete}
                >
                  <i className="fa fa-trash mx-1"></i>
                  Yes, Delete
                </button>
              </div>

            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default ViewContact;
