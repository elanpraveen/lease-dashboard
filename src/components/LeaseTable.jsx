import React from "react";

const LeaseTable = ({ leases, handleSort, sortConfig, onRowClick }) => {
  const getSortIcon = (key) => {
    if (sortConfig.key === key) {
      return sortConfig.direction === "asc" ? "▲" : "▼";
    }
    return "";
  };

  return (
    <div className="table-responsive">
      <table className="table table-striped table-hover align-middle">
        <thead className="table-dark">
          <tr>
            <th>Lease ID</th>
            <th>Customer</th>
            <th>Asset Type</th>
            <th onClick={() => handleSort("leaseAmount")} style={{ cursor: "pointer" }}>
              Lease Amount {getSortIcon("leaseAmount")}
            </th>
            <th>Status</th>
            <th onClick={() => handleSort("startDate")} style={{ cursor: "pointer" }}>
              Start Date {getSortIcon("startDate")}
            </th>
            <th>End Date</th>
          </tr>
        </thead>
        <tbody>
          {leases.length > 0 ? (
            leases.map((lease) => (
              <tr
                key={lease.leaseId}
                onClick={() => onRowClick(lease)}
                style={{ cursor: "pointer" }}
              >
                <td>{lease.leaseId}</td>
                <td>{lease.customerName}</td>
                <td>{lease.assetType}</td>
                <td>₹ {lease.leaseAmount.toLocaleString()}</td>
                <td>
                  <span
                    className={`badge ${
                      lease.status === "Active" ? "bg-success" : "bg-danger"
                    }`}
                  >
                    {lease.status}
                  </span>
                </td>
                <td>{lease.startDate}</td>
                <td>{lease.endDate}</td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="7" className="text-center">
                No records found
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

export default LeaseTable;
