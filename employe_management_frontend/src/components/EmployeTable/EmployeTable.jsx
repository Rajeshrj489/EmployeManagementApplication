import "./EmployeTable.css";
import { Eye, Pencil, Trash2 } from "lucide-react";

function EmployeTable({ employes, onDelete, onEdit }) {
  return (
    <div className="employe-table-container">
      <table className="employe-table">
        <thead>
          <tr>
            <th>Employe Name</th>
            <th>ID</th>
            <th>Department</th>
            <th>Position</th>
            <th>Status</th>
            <th>Join Date</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {employes.length === 0 ? (
            <tr>
              <td colSpan="7" className="no-data">
                No employes found
              </td>
            </tr>
          ) : (
            employes.map((employe) => (
              <tr key={employe.id}>
                <td>
                  <div className="employe-info">
                    <div className="employe-avatar">
                      {employe.firstName?.charAt(0)}
                    </div>

                    <span>
                      {employe.firstName} {employe.lastName}
                    </span>
                  </div>
                </td>

                <td>
                  EMP{String(employe.id).padStart(3, "0")}
                </td>

                <td>{employe.department}</td>

                <td>{employe.position}</td>

                <td>
                  <span
                    className={`status ${employe.status
                      ?.toLowerCase()
                      .replace(" ", "-")}`}
                  >
                    {employe.status}
                  </span>
                </td>

                <td>{employe.joinDate}</td>

                <td>
                  <div className="table-actions">
                    <button className="action-btn view-btn">
                      <Eye size={17} />
                    </button>

                    <button
  className="action-btn edit-btn"
  onClick={() => onEdit(employe)}
>
  <Pencil size={17} />
</button>

                    <button
  className="action-btn delete-btn"
  onClick={() => onDelete(employe.id)}
>
  <Trash2 size={17} />
</button>
                  </div>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}

export default EmployeTable;