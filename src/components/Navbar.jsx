import React from "react";
import style from "./Navbar.module.css";
import { Link } from "react-router-dom";
import SearchContact from "./contact/SearchContact";

import logo from "../assets/logo-w.png";   // اینجا لوگو را اضافه کن

const Navbar = () => {
  return (
    <>
      <nav className={style.navbar}>
        <div className="container">

          <div className="d-flex justify-content-between align-items-center">

            {/* brand */}
            <a href="/" className={style.brand}>
              <img src={logo} alt="logo" className={style.logo} />
              Contact Manager
            </a>

            {/* links */}
            <div>
              <a href="/" className={style.navLink}>Home</a>
              <a href="/" className={style.navLink}>Contacts</a>
            </div>

          </div>

        </div>
      </nav>

      {/* header */}
      <div className={`container ${style.header}`}>

        <h3 className={style.title}>Contacts Manager</h3>

        <Link className={style.createBtn} to="/contacts/add">
          <i className="fa fa-plus-circle mx-2"></i>
          Create Contact
        </Link>

      </div>

      <div className="container">
        <SearchContact />
      </div>
    </>
  );
};

export default Navbar;
