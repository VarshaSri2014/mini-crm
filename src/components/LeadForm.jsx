import { useEffect, useState } from "react";

function LeadForm({ addLead, editLead, isEditing }) {
  const [name, setName] = useState("");
  const [company, setCompany] = useState("");
  const [status, setStatus] = useState("New");

  useEffect(() => {
    if (editLead) {
      setName(editLead.name);
      setCompany(editLead.company);
      setStatus(editLead.status);
    }
  }, [editLead]);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (name.trim() === "" || company.trim() === "") {
      alert("Please fill all fields");
      return;
    }

    addLead({
      id: isEditing ? editLead.id : Date.now(),
      name,
      company,
      status,
    });

    setName("");
    setCompany("");
    setStatus("New");
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Client Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <br />
      <br />

      <input
        type="text"
        placeholder="Company Name"
        value={company}
        onChange={(e) => setCompany(e.target.value)}
      />

      <br />
      <br />

      <select
        value={status}
        onChange={(e) => setStatus(e.target.value)}
      >
        <option value="New">New</option>
        <option value="Contacted">Contacted</option>
        <option value="Qualified">Qualified</option>
        <option value="Converted">Converted</option>
      </select>

      <br />
      <br />

      <button type="submit">
        {isEditing ? "Update Lead" : "Add Lead"}
      </button>
    </form>
  );
}

export default LeadForm;