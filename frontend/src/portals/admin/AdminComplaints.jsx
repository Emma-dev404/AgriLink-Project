
import React, { useState } from 'react';

function AdminComplaints() {
  const [complaints, setComplaints] = useState([
    {
      id: 'CMP001',
      customer: 'John Kamau',
      subject: 'Product quality issue',
      category: 'Product Quality',
      description: 'The tomatoes received were damaged and not fresh.',
      date: '2026-12-10',
      status: 'Open',
      priority: 'High',
      response: ''
    },
    {
      id: 'CMP002',
      customer: 'Mary Wanjiku',
      subject: 'Late delivery',
      category: 'Delivery',
      description: 'My order arrived later than the expected delivery date.',
      date: '2026-12-09',
      status: 'In Progress',
      priority: 'Medium',
      response: 'We are investigating the delivery delay.'
    },
    {
      id: 'CMP003',
      customer: 'Peter Otieno',
      subject: 'Payment problem',
      category: 'Payment',
      description: 'My payment was deducted but the order was not confirmed.',
      date: '2026-12-08',
      status: 'Resolved',
      priority: 'High',
      response: 'The payment issue has been reviewed.'
    },
    {
      id: 'CMP004',
      customer: 'Grace Njeri',
      subject: 'Incorrect product quantity',
      category: 'Order',
      description: 'I received fewer bags of fertilizer than I ordered.',
      date: '2026-12-07',
      status: 'Open',
      priority: 'Low',
      response: ''
    }
  ]);

  const [search, setSearch] = useState('');
  const [filterStatus, setFilterStatus] = useState('All');
  const [selectedComplaint, setSelectedComplaint] = useState(null);
  const [response, setResponse] = useState('');

  const filteredComplaints = complaints.filter(complaint => {
    const matchesSearch =
      complaint.id.toLowerCase().includes(search.toLowerCase()) ||
      complaint.customer.toLowerCase().includes(search.toLowerCase()) ||
      complaint.subject.toLowerCase().includes(search.toLowerCase());

    const matchesStatus =
      filterStatus === 'All' || complaint.status === filterStatus;

    return matchesSearch && matchesStatus;
  });

  const updateStatus = (id, status) => {
    setComplaints(prev =>
      prev.map(complaint =>
        complaint.id === id ? { ...complaint, status } : complaint
      )
    );

    if (selectedComplaint?.id === id) {
      setSelectedComplaint(prev => ({ ...prev, status }));
    }
  };

  const submitResponse = () => {
    if (!response.trim()) {
      alert('Please enter a response before submitting.');
      return;
    }

    setComplaints(prev =>
      prev.map(complaint =>
        complaint.id === selectedComplaint.id
          ? { ...complaint, response: response.trim(), status: 'In Progress' }
          : complaint
      )
    );

    setSelectedComplaint(prev => ({
      ...prev,
      response: response.trim(),
      status: 'In Progress'
    }));

    setResponse('');
    alert('Response saved successfully.');
  };

  const priorityColor = priority => {
    if (priority === 'High') return 'danger';
    if (priority === 'Medium') return 'warning';
    return 'secondary';
  };

  const statusColor = status => {
    if (status === 'Resolved') return 'success';
    if (status === 'In Progress') return 'primary';
    return 'danger';
  };

  return (
    <div className="container-fluid py-4">
      <div className="mb-4">
        <h2 className="fw-bold mb-1">Complaints Management</h2>
        <p className="text-muted mb-0">
          Review customer complaints and manage their resolution.
        </p>
      </div>

      <div className="row g-3 mb-4">
        {[
          {
            title: 'Total Complaints',
            value: complaints.length,
            icon: 'bi-chat-left-text',
            color: 'primary'
          },
          {
            title: 'Open',
            value: complaints.filter(c => c.status === 'Open').length,
            icon: 'bi-exclamation-circle',
            color: 'danger'
          },
          {
            title: 'In Progress',
            value: complaints.filter(c => c.status === 'In Progress').length,
            icon: 'bi-hourglass-split',
            color: 'warning'
          },
          {
            title: 'Resolved',
            value: complaints.filter(c => c.status === 'Resolved').length,
            icon: 'bi-check-circle',
            color: 'success'
          }
        ].map((stat, index) => (
          <div className="col-md-6 col-xl-3" key={index}>
            <div className="card border-0 shadow-sm h-100">
              <div className="card-body d-flex justify-content-between align-items-center">
                <div>
                  <p className="text-muted mb-1">{stat.title}</p>
                  <h3 className="fw-bold mb-0">{stat.value}</h3>
                </div>
                <div className={`bg-${stat.color} bg-opacity-10 text-${stat.color} rounded-3 p-3`}>
                  <i className={`bi ${stat.icon} fs-4`}></i>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="card border-0 shadow-sm">
        <div className="card-body">
          <div className="row g-3 mb-4">
            <div className="col-md-7">
              <div className="input-group">
                <span className="input-group-text bg-white">
                  <i className="bi bi-search"></i>
                </span>
                <input
                  type="text"
                  className="form-control"
                  placeholder="Search complaint ID, customer or subject..."
                  value={search}
                  onChange={e => setSearch(e.target.value)}
                />
              </div>
            </div>

            <div className="col-md-5">
              <select
                className="form-select"
                value={filterStatus}
                onChange={e => setFilterStatus(e.target.value)}
              >
                <option value="All">All Statuses</option>
                <option value="Open">Open</option>
                <option value="In Progress">In Progress</option>
                <option value="Resolved">Resolved</option>
              </select>
            </div>
          </div>

          <div className="table-responsive">
            <table className="table table-hover align-middle">
              <thead className="table-light">
                <tr>
                  <th>Complaint ID</th>
                  <th>Customer</th>
                  <th>Subject</th>
                  <th>Category</th>
                  <th>Date</th>
                  <th>Priority</th>
                  <th>Status</th>
                  <th>Action</th>
                </tr>
              </thead>

              <tbody>
                {filteredComplaints.map(complaint => (
                  <tr key={complaint.id}>
                    <td className="fw-semibold">{complaint.id}</td>
                    <td>{complaint.customer}</td>
                    <td>{complaint.subject}</td>
                    <td>{complaint.category}</td>
                    <td>{complaint.date}</td>
                    <td>
                      <span className={`badge bg-${priorityColor(complaint.priority)}-subtle text-${priorityColor(complaint.priority)}`}>
                        {complaint.priority}
                      </span>
                    </td>
                    <td>
                      <span className={`badge bg-${statusColor(complaint.status)}-subtle text-${statusColor(complaint.status)}`}>
                        {complaint.status}
                      </span>
                    </td>
                    <td>
                      <button
                        className="btn btn-sm btn-outline-primary"
                        onClick={() => {
                          setSelectedComplaint(complaint);
                          setResponse('');
                        }}
                      >
                        <i className="bi bi-eye me-1"></i>
                        Review
                      </button>
                    </td>
                  </tr>
                ))}

                {filteredComplaints.length === 0 && (
                  <tr>
                    <td colSpan="8" className="text-center text-muted py-4">
                      No complaints found.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {selectedComplaint && (
        <div
          className="modal show d-block"
          tabIndex="-1"
          style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}
        >
          <div className="modal-dialog modal-dialog-centered modal-lg">
            <div className="modal-content border-0 shadow">
              <div className="modal-header">
                <h5 className="modal-title fw-bold">Review Complaint</h5>
                <button
                  className="btn-close"
                  onClick={() => setSelectedComplaint(null)}
                ></button>
              </div>

              <div className="modal-body">
                <div className="row g-3 mb-3">
                  <div className="col-md-6">
                    <small className="text-muted">Complaint ID</small>
                    <p className="fw-semibold">{selectedComplaint.id}</p>
                  </div>
                  <div className="col-md-6">
                    <small className="text-muted">Customer</small>
                    <p className="fw-semibold">{selectedComplaint.customer}</p>
                  </div>
                  <div className="col-md-6">
                    <small className="text-muted">Subject</small>
                    <p className="fw-semibold">{selectedComplaint.subject}</p>
                  </div>
                  <div className="col-md-6">
                    <small className="text-muted">Category</small>
                    <p className="fw-semibold">{selectedComplaint.category}</p>
                  </div>
                  <div className="col-md-6">
                    <small className="text-muted">Priority</small>
                    <p>
                      <span className={`badge bg-${priorityColor(selectedComplaint.priority)}-subtle text-${priorityColor(selectedComplaint.priority)}`}>
                        {selectedComplaint.priority}
                      </span>
                    </p>
                  </div>
                  <div className="col-md-6">
                    <small className="text-muted">Date Submitted</small>
                    <p className="fw-semibold">{selectedComplaint.date}</p>
                  </div>
                </div>

                <div className="bg-light rounded p-3 mb-3">
                  <h6 className="fw-bold">Complaint Description</h6>
                  <p className="mb-0">{selectedComplaint.description}</p>
                </div>

                <label className="form-label fw-semibold">Update Status</label>
                <select
                  className="form-select mb-3"
                  value={selectedComplaint.status}
                  onChange={e => updateStatus(selectedComplaint.id, e.target.value)}
                >
                  <option value="Open">Open</option>
                  <option value="In Progress">In Progress</option>
                  <option value="Resolved">Resolved</option>
                </select>

                <label className="form-label fw-semibold">Admin Response</label>
                <textarea
                  className="form-control"
                  rows="4"
                  placeholder="Write a response to the customer..."
                  value={response}
                  onChange={e => setResponse(e.target.value)}
                ></textarea>

                {selectedComplaint.response && (
                  <div className="alert alert-info mt-3 mb-0">
                    <strong>Previous response:</strong>
                    <p className="mb-0 mt-1">{selectedComplaint.response}</p>
                  </div>
                )}
              </div>

              <div className="modal-footer">
                <button
                  className="btn btn-light"
                  onClick={() => setSelectedComplaint(null)}
                >
                  Close
                </button>
                <button
                  className="btn btn-success"
                  onClick={submitResponse}
                >
                  <i className="bi bi-send me-2"></i>
                  Save Response
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default AdminComplaints;
