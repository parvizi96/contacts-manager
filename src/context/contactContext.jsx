import React, { createContext, useState, useEffect } from "react";
import {
  getAllContacts,
  getAllGroups,
  createContact,
  deleteContact,
  updateContact,
  getContact
} from "../services/contactService";



export const ContactContext = createContext();

export const ContactProvider = ({ children }) => {
  const [contacts, setContacts] = useState([]);
  const [groups, setGroups] = useState([]);
  const [loading, setLoading] = useState(false);

  // ---------------------------------------------
  // 🔍 Search State
  // ---------------------------------------------
  const [contactQuery, setContactQuery] = useState("");
  const [filteredContacts, setFilteredContacts] = useState([]);

  // ---------------------------------------------
  // 📦 Initial Fetch (Contacts + Groups)
  // ---------------------------------------------
  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);

        const [contactsData, groupsData] = await Promise.all([
          getAllContacts(),
          getAllGroups()
        ]);

        setContacts(contactsData);
        setGroups(groupsData);

      } catch (err) {
        console.error("❌ Error fetching initial data:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  // ---------------------------------------------
  // 🔎 Filter Contacts based on search query
  // ---------------------------------------------
  useEffect(() => {
    if (!contactQuery.trim()) {
      setFilteredContacts(contacts);
      return;
    }

    const filtered = contacts.filter((c) =>
      c.fullname.toLowerCase().includes(contactQuery.toLowerCase())
    );

    setFilteredContacts(filtered);
  }, [contactQuery, contacts]);

  // ---------------------------------------------
  // 🗑 Delete Contact
  // ---------------------------------------------
  const deleteContactHandler = async (contactId) => {
    try {
      await deleteContact(contactId);

      setContacts((prev) => prev.filter((c) => c.id !== contactId));

    } catch (err) {
      console.error("❌ Error deleting contact:", err);
    }
  };

  // ---------------------------------------------
  // ➕ Create Contact
  // ---------------------------------------------
  const createContactHandler = async (contact) => {
    try {
      const newContact = await createContact(contact);

      setContacts((prev) => [...prev, newContact]);

    } catch (err) {
      console.error("❌ Error creating contact:", err);
    }
  };

  // ---------------------------------------------
  // ✏️ Update Contact
  // ---------------------------------------------
  const updateContactHandler = async (contactId, updatedData) => {
    try {
      const updated = await updateContact(contactId, updatedData);

      setContacts((prev) =>
        prev.map((c) => (c.id === contactId ? updated : c))
      );

    } catch (err) {
      console.error("❌ Error updating contact:", err);
    }
  };

  // ---------------------------------------------
  // 🔗 Get Contact by ID (for Edit / View pages)
  // ---------------------------------------------
  const getContactById = async (contactId) => {
    try {
      return await getContact(contactId);
    } catch (err) {
      console.error("❌ Error fetching contact:", err);
      return null;
    }
  };

  // ---------------------------------------------
  // PROVIDER VALUE
  // ---------------------------------------------
  return (
    <ContactContext.Provider
      value={{
        // data
        contacts,
        filteredContacts,
        groups,
        loading,
        // search
        contactQuery,
        setContactQuery,
        // crud
        deleteContact: deleteContactHandler,
        createContact: createContactHandler,
        updateContact: updateContactHandler,
        getContactById,
      }}
    >
      {children}
    </ContactContext.Provider>
  );
};
