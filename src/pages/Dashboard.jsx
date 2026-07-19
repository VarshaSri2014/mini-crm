import { useState, useEffect } from "react";
import LeadForm from "../components/LeadForm";
import LeadList from "../components/LeadList";

function Dashboard() {
  const [leads, setLeads] = useState(() => {
  const savedLeads = localStorage.getItem("leads");

  return savedLeads ? JSON.parse(savedLeads) : [];
});

  const [editLead, setEditLead] = useState(null);
  const [message, setMessage] = useState("");
  useEffect(() => {
  localStorage.setItem("leads", JSON.stringify(leads));
}, [leads]);

  // Add / Update Lead
  const addLead = (lead) => {
    if (editLead) {
      setLeads(
        leads.map((item) =>
          item.id === editLead.id
            ? { ...lead, id: editLead.id }
            : item
        )
      );

      setMessage("Lead updated successfully ✅");
      setEditLead(null);
    } else {
      setLeads([
        ...leads,
        {
          ...lead,
          id: Date.now(),
        },
      ]);

      setMessage("Lead added successfully ✅");
    }

    setTimeout(() => {
      setMessage("");
    }, 3000);
  };


  // Edit Lead
  const handleEdit = (lead) => {
    setEditLead(lead);
  };


  // Delete Lead
  const deleteLead = (id) => {
    setLeads(leads.filter((lead) => lead.id !== id));

    setMessage("Lead deleted successfully ✅");

    setTimeout(() => {
      setMessage("");
    }, 3000);
  };


  return (
    <div style={{ padding: "20px" }}>

      <h1>Lead Management Dashboard</h1>


      {message && (
        <p
          style={{
            color: "green",
            fontWeight: "bold",
            background: "#e8ffe8",
            padding: "10px",
            borderRadius: "5px",
          }}
        >
          {message}
        </p>
      )}


      <LeadForm
        addLead={addLead}
        editLead={editLead}
        isEditing={editLead !== null}
      />


      <hr />


      <h2>Leads List</h2>


      <LeadList
        leads={leads}
        deleteLead={deleteLead}
        handleEdit={handleEdit}
      />

    </div>
  );
}

export default Dashboard;