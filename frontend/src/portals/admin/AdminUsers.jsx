
import React, { useState } from 'react';

function AdminUsers() {
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('All');
  const [users, setUsers] = useState([
    {
      id: 1,
      name: 'John Kamau',
      email: 'john@gmail.com',
      phone: '0712345678',
      type: 'Farmer',
      location: 'Kiambu',
      status: 'Active'
    },
    {
      id: 2,
      name: 'Mary Wanjiku',
      email: 'mary@gmail.com',
      phone: '0723456789',
      type: 'Buyer',
      location: 'Nairobi',
      status: 'Active'
    },
    {
      id: 3,
      name: 'Peter Otieno',
      email: 'peter@gmail.com',
      phone: '0734567890',
      type: 'Supplier',
      location: 'Kisumu',
      status: 'Suspended'
    },
    {
      id: 4,
      name: 'Grace Njeri',
      email: 'grace@gmail.com',
      phone: '0745678901',
      type: 'Wholesaler',
      location: 'Nakuru',
      status: 'Active'
    },
    {
      id: 5,
      name: 'David Mwangi',
      email: 'david@gmail.com',
      phone: '0756789012',
      type: 'Retailer',
      location: 'Nyeri',
      status: 'Active'
    },
    {
      id: 6,
      name: 'Sarah Achieng',
      email: 'sarah@gmail.com',
      phone: '0767890123',
      type: 'Cooperative',
      location: 'Eldoret',
      status: 'Pending'
    }
  ]);

  const [selectedUser, setSelectedUser] = useState(null);

  const filteredUsers = users.filter((user) => {
    const matchesSearch =
      user.name.toLowerCase().includes(search.toLowerCase()) ||
      user.email.toLowerCase().includes(search.toLowerCase());

    const matchesFilter =
      filter === 'All' || user.type === filter;

    return matchesSearch && matchesFilter;
  });

  const toggleStatus = (id) => {
    setUsers((previousUsers) =>
      previousUsers.map((user) =>
        user.id === id
          ? {
              ...user,
              status:
                user.status === 'Active'
                  ? 'Suspended'
                  : 'Active'
            }
          : user
      )
    );
  };

  const getStatusClass = (status) => {
    switch (status) {
      case 'Active':
        return 'bg-success-subtle text-success-emphasis';
      case 'Suspended':
        return 'bg-danger-subtle text-danger-emphasis';
      case 'Pending':
        return 'bg-warning-subtle text-warning-emphasis';
      default:
        return 'bg-secondary-subtle text-secondary';
    }
  };

  const activeUsers = users.filter(
    (user) => user.status === 'Active'
  ).length;

  const suspendedUsers = users.filter(
    (user) => user.status === 'Suspended'
  ).length;

  return (
    <div>

      {/* PAGE HEADING */}
      <div className="d-flex flex-wrap justify-content-between align-items-center mb-4">

        <div>
          <h3 className="fw-bold mb-1">
            User Management
          </h3>

          <p className="text-muted mb-0">
            Manage and monitor registered AgriLink users.
          </p>
        </div>

        <button className="btn btn-success mt-3 mt-md-0">
          <i className="bi bi-download me-2"></i>
          Export Users
        </button>

      </div>

      {/* STATISTICS */}
      <div className="row g-3 mb-4">

        <div className="col-12 col-md-4">
          <div className="card border-0 shadow-sm">
            <div className="card-body p-4">
              <div className="text-muted mb-2">
                Total Registered Users
              </div>
              <h3 className="fw-bold mb-0">
                {users.length}
              </h3>
            </div>
          </div>
        </div>

        <div className="col-12 col-md-4">
          <div className="card border-0 shadow-sm">
            <div className="card-body p-4">
              <div className="text-muted mb-2">
                Active Users
              </div>
              <h3 className="fw-bold text-success mb-0">
                {activeUsers}
              </h3>
            </div>
          </div>
        </div>

        <div className="col-12 col-md-4">
          <div className="card border-0 shadow-sm">
            <div className="card-body p-4">
              <div className="text-muted mb-2">
                Suspended Users
              </div>
              <h3 className="fw-bold text-danger mb-0">
                {suspendedUsers}
              </h3>
            </div>
          </div>
        </div>

      </div>

      {/* SEARCH AND FILTER */}
      <div className="card border-0 shadow-sm mb-4">

        <div className="card-body p-3">

          <div className="row g-3">

            <div className="col-12 col-md-8">
              <div className="input-group">
                <span className="input-group-text bg-white">
                  <i className="bi bi-search"></i>
                </span>

                <input
                  type="text"
                  className="form-control"
                  placeholder="Search by name or email..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />
              </div>
            </div>

            <div className="col-12 col-md-4">
              <select
                className="form-select"
                value={filter}
                onChange={(e) => setFilter(e.target.value)}
              >
                <option value="All">All Account Types</option>
                <option value="Farmer">Farmer</option>
                <option value="Buyer">Buyer</option>
                <option value="Supplier">Supplier</option>
                <option value="Wholesaler">Wholesaler</option>
                <option value="Retailer">Retailer</option>
                <option value="Cooperative">Cooperative</option>
              </select>
            </div>

          </div>

        </div>

      </div>

      {/* USERS TABLE */}
      <div className="card border-0 shadow-sm">

        <div className="card-body p-4">

          <div className="d-flex justify-content-between align-items-center mb-4">
            <h5 className="fw-bold mb-0">
              Registered Users
            </h5>

            <span className="text-muted small">
              {filteredUsers.length} users found
            </span>
          </div>

          <div className="table-responsive">

            <table className="table align-middle">

              <thead className="table-light">
                <tr>
                  <th>User</th>
                  <th>Phone</th>
                  <th>Account Type</th>
                  <th>Location</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>

              <tbody>

                {filteredUsers.map((user) => (
                  <tr key={user.id}>

                    <td>
                      <div className="fw-semibold">
                        {user.name}
                      </div>
                      <small className="text-muted">
                        {user.email}
                      </small>
                    </td>

                    <td>{user.phone}</td>

                    <td>
                      <span className="badge bg-light text-dark border">
                        {user.type}
                      </span>
                    </td>

                    <td>{user.location}</td>

                    <td>
                      <span className={`badge rounded-pill px-3 py-2 ${getStatusClass(user.status)}`}>
                        {user.status}
                      </span>
                    </td>

                    <td>
                      <div className="d-flex gap-2">

                        <button
                          className="btn btn-sm btn-outline-primary"
                          title="View Details"
                          onClick={() => setSelectedUser(user)}
                        >
                          <i className="bi bi-eye"></i>
                        </button>

                        <button
                          className={`btn btn-sm ${
                            user.status === 'Active'
                              ? 'btn-outline-danger'
                              : 'btn-outline-success'
                          }`}
                          title={
                            user.status === 'Active'
                              ? 'Suspend User'
                              : 'Activate User'
                          }
                          onClick={() => toggleStatus(user.id)}
                        >
                          <i className={`bi ${
                            user.status === 'Active'
                              ? 'bi-person-x'
                              : 'bi-person-check'
                          }`}></i>
                        </button>

                      </div>
                    </td>

                  </tr>
                ))}

                {filteredUsers.length === 0 && (
                  <tr>
                    <td colSpan="6" className="text-center py-4 text-muted">
                      No users found.
                    </td>
                  </tr>
                )}

              </tbody>

            </table>

          </div>

        </div>

      </div>

      {/* USER DETAILS MODAL */}
      {selectedUser && (
        <div
          className="modal d-block"
          tabIndex="-1"
          style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}
        >
          <div className="modal-dialog modal-dialog-centered">
            <div className="modal-content border-0 shadow">

              <div className="modal-header">
                <h5 className="modal-title fw-bold">
                  User Details
                </h5>

                <button
                  className="btn-close"
                  onClick={() => setSelectedUser(null)}
                ></button>
              </div>

              <div className="modal-body">

                <div className="mb-3">
                  <small className="text-muted">Full Name</small>
                  <div className="fw-semibold">
                    {selectedUser.name}
                  </div>
                </div>

                <div className="mb-3">
                  <small className="text-muted">Email Address</small>
                  <div className="fw-semibold">
                    {selectedUser.email}
                  </div>
                </div>

                <div className="mb-3">
                  <small className="text-muted">Phone Number</small>
                  <div className="fw-semibold">
                    {selectedUser.phone}
                  </div>
                </div>

                <div className="mb-3">
                  <small className="text-muted">Account Type</small>
                  <div className="fw-semibold">
                    {selectedUser.type}
                  </div>
                </div>

                <div className="mb-3">
                  <small className="text-muted">Location</small>
                  <div className="fw-semibold">
                    {selectedUser.location}
                  </div>
                </div>

                <div>
                  <small className="text-muted">Account Status</small>
                  <div>
                    <span className={`badge rounded-pill px-3 py-2 ${getStatusClass(selectedUser.status)}`}>
                      {selectedUser.status}
                    </span>
                  </div>
                </div>

              </div>

              <div className="modal-footer">
                <button
                  className="btn btn-secondary"
                  onClick={() => setSelectedUser(null)}
                >
                  Close
                </button>
              </div>

            </div>
          </div>
        </div>
      )}

    </div>
  );
}

export default AdminUsers;
