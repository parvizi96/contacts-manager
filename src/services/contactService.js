// All requests are mapped to fakeBackend.ts interceptors.
// No need for full URLs (Vite dev server handles them)

export const getAllContacts = async () => {
    const response = await fetch("/contacts");
    return await response.json();
  };
  
  export const getContact = async (contactId) => {
    const response = await fetch(`/contacts/${contactId}`);
    return await response.json();
  };
  
  export const getAllGroups = async () => {
    const response = await fetch("/groups");
    return await response.json();
  };
  
  export const createContact = async (contact) => {
    const response = await fetch("/contacts", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(contact),
    });
  
    return await response.json();
  };
  
  export const updateContact = async (contactId, updatedContact) => {
    const response = await fetch(`/contacts/${contactId}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(updatedContact),
    });
  
    return await response.json();
  };
  
  export const deleteContact = async (contactId) => {
    const response = await fetch(`/contacts/${contactId}`, {
      method: "DELETE",
    });
  
    return await response.json();
  };
  