import React, { useEffect, useState, useContext } from "react";
import { Formik, Form, Field, ErrorMessage } from "formik";
import Spinner from "../Spiner";
import style from "./addContact.module.css";
import { useParams, useNavigate } from "react-router-dom";
import { ContactContext } from "../../context/contactContext";
import { contactSchema } from "./../../validations/contactValidations";
import { toast } from "react-toastify";

const EditContact = () => {
  const { contactId } = useParams();
  const navigate = useNavigate();

  const {
    groups,
    loading,
    getContactById,
    updateContact: updateContactHandler,
  } = useContext(ContactContext);

  const [contact, setContact] = useState(null);
  const [localLoading, setLocalLoading] = useState(false);
  const [error, setError] = useState(null);

  // 🟢 گرفتن اطلاعات مخاطب از Context
  useEffect(() => {
    const fetchData = async () => {
      try {
        setLocalLoading(true);
        const contactData = await getContactById(contactId);

        if (!contactData) {
          setError("Contact not found");
          return;
        }

        setContact(contactData);
      } catch (err) {
        console.error("Error fetching contact:", err);
        setError("Failed to load contact data");
      } finally {
        setLocalLoading(false);
      }
    };

    fetchData();
  }, [contactId, getContactById]);

  if (loading || localLoading || !contact) return <Spinner />;

  if (error) {
    return (
      <div className="container text-center mt-5">
        <h3>{error}</h3>
        <button className="btn btn-primary mt-3" onClick={() => navigate("/")}>
          Back to contacts
        </button>
      </div>
    );
  }

  return (
    <section className={`container ${style.wrapper}`}>
      <div className="row justify-content-center">
        <div className="col-md-6">
          <div className={style.formCard}>
            <h4 className={style.title}>Edit Contact</h4>

            <Formik
              enableReinitialize={true}
              initialValues={{
                fullname: contact.fullname || "",
                photo: contact.photo || "",
                mobile: contact.mobile || "",
                email: contact.email || "",
                job: contact.job || "",
                group: contact.group || "",
              }}
              validationSchema={contactSchema}
              validateOnChange={true}
              validateOnBlur={true}
              onSubmit={async (values, { setSubmitting }) => {
                try {
                  await updateContactHandler(contactId, values);
              
                  toast.success("Contact updated successfully!");
              
                  navigate("/");
                } catch (err) {
                  console.error("Update error:", err);
                  toast.error("Failed to update contact.");
                } finally {
                  setSubmitting(false);
                }
              }}              
            >
              {({ errors, touched, isSubmitting }) => (
                <Form>

                  {/* FULL NAME */}
                  <div className={style.formGroup}>
                    <Field
                      name="fullname"
                      type="text"
                      placeholder="Full Name"
                      className={`${style.input} ${
                        errors.fullname && touched.fullname
                          ? style.inputError
                          : ""
                      }`}
                    />
                    <ErrorMessage
                      name="fullname"
                      component="p"
                      className={style.error}
                    />
                  </div>

                  {/* PHOTO */}
                  <div className={style.formGroup}>
                    <Field
                      name="photo"
                      type="text"
                      placeholder="Photo URL"
                      className={`${style.input} ${
                        errors.photo && touched.photo ? style.inputError : ""
                      }`}
                    />
                    <ErrorMessage
                      name="photo"
                      component="p"
                      className={style.error}
                    />
                  </div>

                  {/* MOBILE */}
                  <div className={style.formGroup}>
                    <Field
                      name="mobile"
                      type="text"
                      placeholder="Mobile"
                      className={`${style.input} ${
                        errors.mobile && touched.mobile ? style.inputError : ""
                      }`}
                    />
                    <ErrorMessage
                      name="mobile"
                      component="p"
                      className={style.error}
                    />
                  </div>

                  {/* EMAIL */}
                  <div className={style.formGroup}>
                    <Field
                      name="email"
                      type="email"
                      placeholder="Email"
                      className={`${style.input} ${
                        errors.email && touched.email ? style.inputError : ""
                      }`}
                    />
                    <ErrorMessage
                      name="email"
                      component="p"
                      className={style.error}
                    />
                  </div>

                  {/* JOB */}
                  <div className={style.formGroup}>
                    <Field
                      name="job"
                      type="text"
                      placeholder="Job"
                      className={`${style.input} ${
                        errors.job && touched.job ? style.inputError : ""
                      }`}
                    />
                    <ErrorMessage
                      name="job"
                      component="p"
                      className={style.error}
                    />
                  </div>

                  {/* GROUP */}
                  <Field
                    as="select"
                    name="group"
                    className={`${style.input} ${
                      errors.group && touched.group ? style.inputError : ""
                    }`}
                  >
                    <option value="">Select Group</option>
                    {groups.map((group) => (
                      <option key={group.id} value={group.id}>
                        {group.name}
                      </option>
                    ))}
                  </Field>
                  <ErrorMessage
                    name="group"
                    component="p"
                    className={style.error}
                  />

                  {/* BUTTONS */}
                  <div className={style.buttons}>
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className={style.saveBtn}
                    >
                      <i className="fa fa-check mx-2"></i>
                      {isSubmitting ? "Saving..." : "Save Changes"}
                    </button>

                    <button
                      type="button"
                      className={style.cancelBtn}
                      onClick={() => navigate("/")}
                    >
                      <i className="fa fa-times mx-2"></i>
                      Cancel
                    </button>
                  </div>

                </Form>
              )}
            </Formik>

          </div>
        </div>
      </div>
    </section>
  );
};

export default EditContact;
