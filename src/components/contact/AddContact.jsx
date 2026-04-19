import React, { useContext } from "react";
import { Formik, Form, Field, ErrorMessage } from "formik";
import Spinner from "../Spiner";
import { ContactContext } from "../../context/contactContext";
import style from "./addContact.module.css";
import { contactSchema } from "./../../validations/contactValidations";
import { toast } from "react-toastify"; // ← اضافه شد
import { useNavigate } from "react-router-dom"; // ← اجباری برای redirect سالم

const AddContact = () => {
  const { groups, createContact, loading } = useContext(ContactContext);
  const navigate = useNavigate(); // ← راه بهتر برای هدایت

  return (
    <section className={`container ${style.wrapper}`}>
      {loading ? (
        <Spinner />
      ) : (
        <div className="row justify-content-center">
          <div className="col-md-6">
            <div className={style.formCard}>
              <h4 className={style.title}>Create New Contact</h4>

              <Formik
                initialValues={{
                  fullname: "",
                  photo: "",
                  mobile: "",
                  email: "",
                  job: "",
                  group: "",
                }}
                validationSchema={contactSchema}
                validateOnChange={true}
                validateOnBlur={true}
                onSubmit={async (values, { resetForm, setSubmitting }) => {
                  try {
                    await createContact(values);

                    toast.success("Contact created successfully!");

                    resetForm();
                    navigate("/"); 
                  } catch (error) {
                    toast.error("خطا در ساخت کاربر!");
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
                          errors.photo && touched.photo
                            ? style.inputError
                            : ""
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
                          errors.mobile && touched.mobile
                            ? style.inputError
                            : ""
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
                          errors.email && touched.email
                            ? style.inputError
                            : ""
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
                          errors.job && touched.job
                            ? style.inputError
                            : ""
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
                        errors.group && touched.group
                          ? style.inputError
                          : ""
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
                        {isSubmitting ? "Saving..." : "Create"}
                      </button>

                      <button
                        type="button"
                        onClick={() => navigate("/")}
                        className={style.cancelBtn}
                      >
                        Cancel
                      </button>
                    </div>
                  </Form>
                )}
              </Formik>

            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default AddContact;
