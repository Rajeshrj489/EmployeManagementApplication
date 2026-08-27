import { useState } from "react";
import "./LeaveManagement.css";

import {
  CalendarDays,
  Search,
  Check,
  X,
  Clock,
  UserRound,
} from "lucide-react";

function LeaveManagement({ employes = [] }) {
  const [searchTerm, setSearchTerm] = useState("");

  const [leaveRequests, setLeaveRequests] = useState([
    {
      id: 1,
      employeId: employes[0]?.id,
      employeName: employes[0]
        ? `${employes[0].firstName} ${employes[0].lastName}`
        : " Employee 1",
      department: employes[0]?.department || "Engineering",
      leaveType: "Sick Leave",
      fromDate: "2026-08-27",
      toDate: "2026-08-29",
      reason: "Medical appointment",
      status: "Pending",
    },
    {
      id: 2,
      employeId: employes[1]?.id,
      employeName: employes[1]
        ? `${employes[1].firstName} ${employes[1].lastName}`
        : "Employee 2",
      department: employes[1]?.department || "Marketing",
      leaveType: "Casual Leave",
      fromDate: "2026-08-25",
      toDate: "2026-08-26",
      reason: "Going for medical checkup",
      status: "Pending",
    },
  ]);

  const updateLeaveStatus = (id, status) => {
    setLeaveRequests((previousRequests) =>
      previousRequests.map((request) =>
        request.id === id
          ? {
              ...request,
              status,
            }
          : request
      )
    );
  };

  const filteredRequests = leaveRequests.filter((request) => {
    const searchValue = searchTerm.toLowerCase();

    return (
      request.employeName.toLowerCase().includes(searchValue) ||
      request.department.toLowerCase().includes(searchValue) ||
      request.leaveType.toLowerCase().includes(searchValue) ||
      request.status.toLowerCase().includes(searchValue)
    );
  });

  const pendingCount = leaveRequests.filter(
    (request) => request.status === "Pending"
  ).length;

  return (
    <div className="leave-management-page">

      {/* HEADER */}
      <div className="leave-page-header">
        <div>
          <h1>Leave Management</h1>
          <p>Manage and review employee leave requests</p>
        </div>

        <div className="leave-summary">
          <div className="summary-number">
            {pendingCount}
          </div>

          <span>Pending Requests</span>
        </div>
      </div>


      {/* TOOLBAR */}
      <div className="leave-toolbar">

        <div className="leave-search">
          <Search size={19} />

          <input
            type="text"
            placeholder="Search employee or leave type..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        <div className="leave-total">
          {filteredRequests.length} Requests
        </div>

      </div>


      {/* LEAVE TABLE */}
      <div className="leave-card">

        <div className="leave-table-header">
          <span>Employee</span>
          <span>Leave Type</span>
          <span>Duration</span>
          <span>Reason</span>
          <span>Status</span>
          <span>Actions</span>
        </div>


        <div className="leave-list">

          {filteredRequests.length > 0 ? (

            filteredRequests.map((request) => (

              <div className="leave-row" key={request.id}>

                {/* EMPLOYEE */}
                <div className="leave-employee">

                  <div className="leave-avatar">
                    {request.employeName.charAt(0).toUpperCase()}
                  </div>

                  <div className="employee-info">
                    <h3>{request.employeName}</h3>

                    <p>
                      <UserRound size={13} />
                      {request.department}
                    </p>
                  </div>

                </div>


                {/* LEAVE TYPE */}
                <div className="leave-type">
                  {request.leaveType}
                </div>


                {/* DURATION */}
                <div className="leave-duration">

                  <CalendarDays size={17} />

                  <div>
                    <span>{request.fromDate}</span>
                    <small>to</small>
                    <span>{request.toDate}</span>
                  </div>

                </div>


                {/* REASON */}
                <div
                  className="leave-reason"
                  title={request.reason}
                >
                  {request.reason}
                </div>


                {/* STATUS */}
                <div>

                  <span
                    className={`leave-status ${request.status.toLowerCase()}`}
                  >

                    {request.status === "Pending" && (
                      <Clock size={15} />
                    )}

                    {request.status === "Approved" && (
                      <Check size={15} />
                    )}

                    {request.status === "Rejected" && (
                      <X size={15} />
                    )}

                    {request.status}

                  </span>

                </div>


                {/* ACTIONS */}
                <div className="leave-actions">

                  {request.status === "Pending" ? (

                    <>
                      <button
                        className="approve-btn"
                        title="Approve Leave"
                        onClick={() =>
                          updateLeaveStatus(
                            request.id,
                            "Approved"
                          )
                        }
                      >
                        <Check size={18} />
                      </button>


                      <button
                        className="reject-btn"
                        title="Reject Leave"
                        onClick={() =>
                          updateLeaveStatus(
                            request.id,
                            "Rejected"
                          )
                        }
                      >
                        <X size={18} />
                      </button>
                    </>

                  ) : (

                    <span className="completed-action">
                      Completed
                    </span>

                  )}

                </div>

              </div>

            ))

          ) : (

            <div className="no-leave-requests">

              <div className="empty-icon">
                <CalendarDays size={30} />
              </div>

              <h3>No leave requests found</h3>

              <p>
                Try searching for another employee
              </p>

            </div>

          )}

        </div>

      </div>

    </div>
  );
}

export default LeaveManagement;