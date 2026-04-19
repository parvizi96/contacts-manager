import { useContext, useDeferredValue, useEffect, useState } from "react";
import { ContactContext } from "../../context/contactContext";
import style from "./searchContact.module.css";

const SearchContact = () => {
  const { setContactQuery } = useContext(ContactContext);
  const [search, setSearch] = useState("");

  const deferredSearch = useDeferredValue(search);

  useEffect(() => {
    setContactQuery(deferredSearch);
  }, [deferredSearch, setContactQuery]);

  return (
    <div className={`row ${style.searchBox}`}>
      <div className="col-md-6">
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className={`form-control ${style.searchInput}`}
          placeholder="Search contacts..."
        />
      </div>
    </div>
  );
};

export default SearchContact;
