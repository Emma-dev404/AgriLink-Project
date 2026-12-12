
import React, { useState } from 'react';

function AdminAnnouncements() {
  const [announcements, setAnnouncements] = useState([
    {
      id: 1,
      title: 'Welcome to AgriLink',
      message: 'Welcome to our agricultural marketplace. Connect with farmers, buyers and suppliers across Kenya.',
      audience: 'Everyone',
      date: '2026-12-10',
      status: 'Published'
    },
    {
      id: 2,
      title: 'Platform Maintenance Notice',
      message: 'AgriLink will undergo scheduled maintenance. Some services may temporarily be unavailable.',
      audience: 'Everyone',
      date: '2026-12-12',
      status: 'Scheduled'
    },
    {
      id: 3,
      title: 'New Supplier Registration',
      message: 'Agricultural suppliers are encouraged to register and list their products on AgriLink.',
      audience: 'Suppliers',
      date: '2026-12-08',
      status: 'Published'
    }
  ]);

  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [search, setSearch] = useState('');
  const [filterStatus, setFilterStatus] = useState('All');

  const emptyForm = {
    title: '',
    message: '',
    audience: 'Everyone',
    date: '',
    status: 'Draft'
  };

  const [formData, setFormData] = useState(emptyForm);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const openCreateForm = () => {
    setEditingId(null);
    setFormData(emptyForm);
    setShowForm(true);
  };

  const openEditForm = (announcement) => {
    setEditingId(announcement.id);
    setFormData({
      title: announcement.title,
      message: announcement.message,
      audience: announcement.audience,
      date: announcement.date,
      status: announcement.status
    });
    setShowForm(true);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.title.trim() || !formData.message.trim() || !formData.date) {
      alert('Please complete all required fields.');
      return;
    }

    if (editingId) {
      setAnnouncements(prev =>
        prev.map(item =>
          item.id === editingId
            ? { ...item, ...formData }
            : item
        )
      );
      alert('Announcement updated successfully.');
    } else {
      setAnnouncements(prev => [
        {
          id: Date.now(),
          ...formData
        },
        ...prev
      ]);
      alert('Announcement created successfully.');
    }

    setShowForm(false);
    setEditingId(null);
    setFormData(emptyForm);
  };

  const deleteAnnouncement = (id) => {
    if (window.confirm('Are you sure you want to delete this announcement?')) {
      setAnnouncements(prev => prev.filter(item => item.id !== id));
    }
  };

  const filteredAnnouncements = announcements.filter(item => {
    const matchesSearch =
      item.title.toLowerCase().includes(search.toLowerCase()) ||
      item.message.toLowerCase().includes(search.toLowerCase());

    const matchesStatus =
      filterStatus === 'All' || item.status === filterStatus;

    return matchesSearch && matchesStatus;
  });

  const statusColor = (status) => {
    switch (status) {
      case 'Published': return 'success';
      case 'Scheduled': return 'primary';
      case 'Draft': return 'secondary';
      default: return 'warning';
    }
  };

  return (
    <div className="container-fluid py-4">
      <div className="d-flex flex-wrap justify-content-between align-items-center mb-4 gap-3">
        <div>
          <h2 className="fw-bold mb-1">Announcements</h2>
          <p className="text-muted mb-0">
            Communicate important updates to AgriLink users.
          </p>
        </div>

        <button className="btn btn-success" onClick={openCreateForm}>
          <i className="bi bi-plus-circle me-2"></i>
          Create Announcement
        </button>
      </div>

      <div className="row g-3 mb-4">
        {[
          {
            title: 'Total Announcements',
            value: announcements.length,
            icon: 'bi-megaphone',
            color: 'primary'
          },
          {
            title: 'Published',
            value: announcements.filter(a => a.status === 'Published').length,
            icon: 'bi-check-circle',
            color: 'success'
          },
          {
            title: 'Scheduled',
            value: announcements.filter(a => a.status === 'Scheduled').length,
            icon: 'bi-calendar-event',
            color: 'info'
          },
          {
            title: 'Drafts',
            value: announcements.filter(a => a.status === 'Draft').length,
            icon: 'bi-file-earmark-text',
            color: 'warning'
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
                  placeholder="Search announcements..."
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
                <option value="Published">Published</option>
                <option value="Scheduled">Scheduled</option>
                <option value="Draft">Draft</option>
              </select>
            </div>
          </div>

          <div className="table-responsive">
            <table className="table table-hover align-middle">
              <thead className="table-light">
                <tr>
                  <th>Announcement</th>
                  <th>Target Audience</th>
                  <th>Date</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>

              <tbody>
                {filteredAnnouncements.map(item => (
                  <tr key={item.id}>
                    <td>
                      <div className="fw-semibold">{item.title}</div>
                      <small className="text-muted">
                        {item.message.length > 65
                          ? `${item.message.substring(0, 65)}...`
                          : item.message}
                      </small>
                    </td>
                    <td>{item.audience}</td>
                    <td>{item.date}</td>
                    <td>
                      <span className={`badge bg-${statusColor(item.status)}-subtle text-${statusColor(item.status)}`}>
                        {item.status}
                      </span>
                    </td>
                    <td>
                      <div className="d-flex gap-2">
                        <button
                          className="btn btn-sm btn-outline-primary"
                          title="Edit announcement"
                          onClick={() => openEditForm(item)}
                        >
                          <i className="bi bi-pencil"></i>
                        </button>

                        <button
                          className="btn btn-sm btn-outline-danger"
                          title="Delete announcement"
                          onClick={() => deleteAnnouncement(item.id)}
                        >
                          <i className="bi bi-trash"></i>
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}

                {filteredAnnouncements.length === 0 && (
                  <tr>
                    <td colSpan="5" className="text-center text-muted py-4">
                      No announcements found.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {showForm && (
        <div
          className="modal show d-block"
          tabIndex="-1"
          style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}
        >
          <div className="modal-dialog modal-dialog-centered">
            <div className="modal-content border-0 shadow">
              <form onSubmit={handleSubmit}>
                <div className="modal-header">
                  <h5 className="modal-title fw-bold">
                    {editingId ? 'Edit Announcement' : 'Create Announcement'}
                  </h5>
                  <button
                    type="button"
                    className="btn-close"
                    onClick={() => setShowForm(false)}
                  ></button>
                </div>

                <div className="modal-body">
                  <div className="mb-3">
                    <label className="form-label fw-semibold">Title</label>
                    <input
                      type="text"
                      name="title"
                      className="form-control"
                      value={formData.title}
                      onChange={handleChange}
                      placeholder="Enter announcement title"
                      required
                    />
                  </div>

                  <div className="mb-3">
                    <label className="form-label fw-semibold">Message</label>
                    <textarea
                      name="message"
                      className="form-control"
                      rows="4"
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Write your announcement..."
                      required
                    ></textarea>
                  </div>

                  <div className="mb-3">
                    <label className="form-label fw-semibold">Target Audience</label>
                    <select
                      name="audience"
                      className="form-select"
                      value={formData.audience}
                      onChange={handleChange}
                    >
                      <option value="Everyone">Everyone</option>
                      <option value="Farmers">Farmers</option>
                      <option value="Buyers">Buyers</option>
                      <option value="Suppliers">Suppliers</option>
                      <option value="Wholesalers">Wholesalers</option>
                      <option value="Retailers">Retailers</option>
                    </select>
                  </div>

                  <div className="mb-3">
                    <label className="form-label fw-semibold">Publication Date</label>
                    <input
                      type="date"
                      name="date"
                      className="form-control"
                      value={formData.date}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div className="mb-3">
                    <label className="form-label fw-semibold">Status</label>
                    <select
                      name="status"
                      className="form-select"
                      value={formData.status}
                      onChange={handleChange}
                    >
                      <option value="Draft">Draft</option>
                      <option value="Scheduled">Scheduled</option>
                      <option value="Published">Published</option>
                    </select>
                  </div>
                </div>

                <div className="modal-footer">
                  <button
                    type="button"
                    className="btn btn-light"
                    onClick={() => setShowForm(false)}
                  >
                    Cancel
                  </button>
                  <button type="submit" className="btn btn-success">
                    <i className="bi bi-check-circle me-2"></i>
                    {editingId ? 'Save Changes' : 'Create Announcement'}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default AdminAnnouncements;
