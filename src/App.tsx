import {
  Contacts,
  Navbar,
  AddContact,
  ViewContact,
  EditContact
} from "./components";


import { Route, Routes, Navigate } from "react-router-dom";
import { ContactProvider } from "./context/contactContext";
import { ToastContainer, toast } from "react-toastify";

function App() {
  return (
    <ContactProvider>
      <div className="main">

        <Navbar />
        <ToastContainer/>

        <Routes>
          <Route path="/" element={<Navigate to="/contacts" />} />

          <Route path="/contacts" element={<Contacts />} />

          <Route path="/contacts/add" element={<AddContact />} />

          <Route path="/contacts/:contactId" element={<ViewContact />} />

          <Route path="/contacts/edit/:contactId" element={<EditContact />} />
        </Routes>

      </div>
    </ContactProvider>
  );
}

export default App;
