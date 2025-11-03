import React, { useEffect, useState, useMemo } from "react";
import LeaseTable from "./components/LeaseTable";
import LeaseModal from "./components/LeaseModal";

const App = () => {
  const [leases, setLeases] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [sortConfig, setSortConfig] = useState({ key: "", direction: "" });
  const [selectedLease, setSelectedLease] = useState(null);

  useEffect(() => {
    fetch("/leases.json")
      .then((res) => res.json())
      .then((data) => {
        setLeases(data);
        setFiltered(data);
      })
      .catch((err) => console.error("Error fetching data:", err));
  }, []);

  useEffect(() => {
    let result = leases;
    if (searchTerm) {
      result = result.filter(
        (item) =>
          item.customerName.toLowerCase().includes(searchTerm.toLowerCase()) ||
          item.leaseId.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }
    if (statusFilter) {
      result = result.filter((item) => item.status === statusFilter);
    }
    setFiltered(result);
  }, [searchTerm, statusFilter, leases]);

  const sortedData = useMemo(() => {
    let sortable = [...filtered];
    if (sortConfig.key) {
      sortable.sort((a, b) => {
        if (sortConfig.key === "leaseAmount") {
          return sortConfig.direction === "asc"
            ? a.leaseAmount - b.leaseAmount
            : b.leaseAmount - a.leaseAmount;
        } else if (sortConfig.key === "startDate") {
          return sortConfig.direction === "asc"
            ? new Date(a.startDate) - new Date(b.startDate)
            : new Date(b.startDate) - new Date(a.startDate);
        }
        return 0;
      });
    }
    return sortable;
  }, [filtered, sortConfig]);

  const handleSort = (key) => {
    let direction = "asc";
    if (sortConfig.key === key && sortConfig.direction === "asc") {
      direction = "desc";
    }
    setSortConfig({ key, direction });
  };

  const resetFilters = () => {
    setSearchTerm("");
    setStatusFilter("");
    setFiltered(leases);
  };

  return (
    <div className="container mt-4">
      <h3 className="text-center mb-4">Lease Summary Dashboard</h3>

      {/* Filters */}
      <div className="row mb-3">
        <div className="col-md-4 mb-2">
          <input
            type="text"
            className="form-control"
            placeholder="Search by Customer or Lease ID"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <div className="col-md-3 mb-2">
          <select
            className="form-select"
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
          >
            <option value="">All Status</option>
            <option value="Active">Active</option>
            <option value="Closed">Closed</option>
          </select>
        </div>
        <div className="col-md-2 mb-2">
          <button className="btn btn-secondary w-100" onClick={resetFilters}>
            Reset
          </button>
        </div>
      </div>

      {/* Lease Table */}
      <LeaseTable
        leases={sortedData}
        handleSort={handleSort}
        sortConfig={sortConfig}
        onRowClick={(lease) => setSelectedLease(lease)}
      />
      {/* Lease Details Modal */}
      {selectedLease && (
        <LeaseModal lease={selectedLease} onClose={() => setSelectedLease(null)} />
      )}
    </div>
  );
};

export default App;
