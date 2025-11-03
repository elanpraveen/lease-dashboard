import React from "react";

const LeaseModal = ({ lease, onClose }) => {
  return (
    <div className="modal show d-block" tabIndex="-1" role="dialog">
      <div className="modal-dialog" role="document">
        <div className="modal-content shadow-lg">
          <div className="modal-header bg-dark text-white">
            <h5 className="modal-title">Lease Details</h5>
            <button
              type="button"
              className="btn-close btn-close-white"
              onClick={onClose}
            ></button>
          </div>
          <div className="modal-body">
            <ul className="list-group">
              <li className="list-group-item">
                <strong>Lease ID:</strong> {lease.leaseId}
              </li>
              <li className="list-group-item">
                <strong>Customer Name:</strong> {lease.customerName}
              </li>
              <li className="list-group-item">
                <strong>Asset Type:</strong> {lease.assetType}
              </li>
              <li className="list-group-item">
                <strong>Lease Amount:</strong> ₹ {lease.leaseAmount.toLocaleString()}
              </li>
              <li className="list-group-item">
                <strong>Start Date:</strong> {lease.startDate}
              </li>
              <li className="list-group-item">
                <strong>End Date:</strong> {lease.endDate}
              </li>
              <li className="list-group-item">
                <strong>Status:</strong>{" "}
                <span
                  className={`badge ${
                    lease.status === "Active" ? "bg-success" : "bg-danger"
                  }`}
                >
                  {lease.status}
                </span>
              </li>
            </ul>
          </div>
          <div className="modal-footer">
            <button className="btn btn-secondary" onClick={onClose}>
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LeaseModal;
