import React, { useContext } from "react";
import Contact from "./Contact";
import Spinner from "../Spiner";
import style from "./contactsPage.module.css";
import notFound from '../../assets/no-found.gif';
import { Link } from "react-router-dom";

import { ContactContext } from "../../context/contactContext";

const Contacts = () => {

  const {
    filteredContacts,
    loading,
    groups,
    deleteContact
  } = useContext(ContactContext);

  return (
    <React.Fragment>

      <section className={`container ${style.wrapper}`}>

        {
          loading ? <Spinner /> : (

            <div className={`row ${style.contactsGrid}`}>
              {

                Array.isArray(filteredContacts) && filteredContacts.length > 0 ? (
                  filteredContacts.map(c => (
                    <Contact
                      key={c.id}
                      contact={c}
                      groups={groups}
                      deleteContact={deleteContact}
                    />
                  ))
                ) : (

                  <div className={`col-12 ${style.emptyState}`}>

                    <img
                      src={notFound}
                      alt="not found"
                      className={style.emptyImage}
                    />

                    <h4 className={style.emptyTitle}>
                      No Contacts Found
                    </h4>

                    <p className={style.emptyText}>
                      You don't have any contacts yet. Start by creating a new one.
                    </p>

                    <Link to="/contacts/add" className={style.emptyBtn}>
                      <i className="fa fa-plus-circle mx-2"></i>
                      Create Contact
                    </Link>

                  </div>
                )
              }
            </div>
          )
        }

      </section>

    </React.Fragment>
  );
};

export default Contacts;
