const CONTACTS_KEY = "contacts_db";
const GROUPS_KEY = "groups_db";

const seedGroups = [
  { id: "1", name: "Family" },
  { id: "2", name: "Friends" },
  { id: "3", name: "Work" }
];

const seedContacts = [
  {
    id: "1",
    fullname: "Ali Ahmadi",
    photo: "/P(1).png",
    mobile: "09120000000",
    email: "ali@test.com",
    job: "Developer",
    group: "1"
  },
  {
    id: "2",
    fullname: "Sara Mohammadi",
    photo: "",
    mobile: "09123334455",
    email: "sara@test.com",
    job: "Designer",
    group: "2"
  },
  {
    id: "3",
    fullname: "Reza Karimi",
    photo: "",
    mobile: "09125556677",
    email: "reza@test.com",
    job: "Manager",
    group: "3"
  }
];

if (!localStorage.getItem(CONTACTS_KEY)) {
  localStorage.setItem(CONTACTS_KEY, JSON.stringify(seedContacts));
}

if (!localStorage.getItem(GROUPS_KEY)) {
  localStorage.setItem(GROUPS_KEY, JSON.stringify(seedGroups));
}

const originalFetch = window.fetch;

window.fetch = async (url: any, options: any = {}) => {
  const { method = "GET" } = options;

  let contacts = JSON.parse(localStorage.getItem(CONTACTS_KEY) || "[]");
  let groups = JSON.parse(localStorage.getItem(GROUPS_KEY) || "[]");

  await new Promise(res => setTimeout(res, 300));

  // GET CONTACTS
  if (url.endsWith("/contacts") && method === "GET") {
    return response(contacts);
  }

  // GET GROUPS
  if (url.endsWith("/groups") && method === "GET") {
    return response(groups);
  }

  // GET SINGLE CONTACT
  if (url.match(/\/contacts\/\w+$/) && method === "GET") {
    const id = url.split("/").pop();
    const contact = contacts.find((c: any) => c.id === id);
    return response(contact);
  }

  // CREATE CONTACT
  if (url.endsWith("/contacts") && method === "POST") {
    const newContact = JSON.parse(options.body);
    newContact.id = Date.now().toString();

    contacts.push(newContact);
    localStorage.setItem(CONTACTS_KEY, JSON.stringify(contacts));

    return response(newContact);
  }


    // CREATE GROUP
  if (url.endsWith("/groups") && method === "POST") {
    const newGroup = JSON.parse(options.body);
    newGroup.id = Date.now().toString();

    contacts.push(newGroup);
    localStorage.setItem(CONTACTS_KEY, JSON.stringify(groups));

    return response(newContact);
  }
  // UPDATE CONTACT
  if (url.match(/\/contacts\/\w+$/) && method === "PUT") {
    const id = url.split("/").pop();
    const updated = JSON.parse(options.body);

    contacts = contacts.map((c: any) =>
      c.id === id ? { ...updated, id } : c
    );

    localStorage.setItem(CONTACTS_KEY, JSON.stringify(contacts));

    return response(updated);
  }

  // DELETE CONTACT
  if (url.match(/\/contacts\/\w+$/) && method === "DELETE") {
    const id = url.split("/").pop();

    contacts = contacts.filter((c: any) => c.id !== id);

    localStorage.setItem(CONTACTS_KEY, JSON.stringify(contacts));

    return response({});
  }

  return originalFetch(url, options);
};

function response(data: any) {
  return Promise.resolve({
    ok: true,
    json: () => Promise.resolve(data)
  });
}
