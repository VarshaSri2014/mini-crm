function LeadList({ leads, deleteLead, handleEdit }) {
  return (
    <div>
      {leads.map((lead) => (
        <div key={lead.id} className="lead-card">
          <h3>{lead.name}</h3>

          <p>Company: {lead.company}</p>

          <p>Status: {lead.status}</p>

          <button
  className="edit-btn"
  onClick={() => handleEdit(lead)}
>
  Edit
</button>

<button
  className="delete-btn"
  onClick={() => deleteLead(lead.id)}
>
  Delete
</button>
        </div>
      ))}
    </div>
  );
}

export default LeadList;