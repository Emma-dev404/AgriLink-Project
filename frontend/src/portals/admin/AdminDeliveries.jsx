
import React, { useState } from 'react';

function AdminDeliveries() {
  const [deliveries, setDeliveries] = useState([
    {
      id: 'DEL001',
      order: 'ORD001',
      customer: 'John Kamau',
      farmer: 'Green Valley Farm',
      destination: 'Nairobi',
      courier: 'AgriLink Express',
      date: '2026-12-11',
      status: 'In Transit'
    },
    {
      id: 'DEL002',
      order: 'ORD002',
      customer: 'Mary Wanjiku',
      farmer: 'Fresh Harvest Farm',
      destination: 'Nakuru',
      courier: 'Farm Connect',
      date: '2026-12-10',
      status: 'Delivered'
    },
    {
      id: 'DEL003',
      order: 'ORD003',
      customer: 'Peter Otieno',
      farmer: 'Sunrise Farms',
      destination: 'Kisumu',
      courier: 'AgriLink Express',
      date: '2026-12-11',
      status: 'Pending'
    },
    {
      id: 'DEL004',
      order: 'ORD004',
      customer: 'Grace Njeri',
      farmer: 'Organic Fields',
      destination: 'Kiambu',
      courier: 'Quick Farm Logistics',
      date: '2026-12-09',
      status: 'Delayed'
    }
  ]);

  const [search, setSearch] = useState('');
  const [filterStatus, setFilterStatus] = useState('All');
  const [selectedDelivery, setSelectedDelivery] = useState(null);

  const updateStatus = (id, status) => {
    setDeliveries(prev =>
      prev.map(delivery =>
        delivery.id === id ? { ...delivery, status } : delivery
      )
    );
  };

  const filteredDeliveries = deliveries.filter(delivery => {
    const matchesSearch =
      delivery.id.toLowerCase().includes(search.toLowerCase()) ||
      delivery.order.toLowerCase().includes(search.toLowerCase()) ||
      delivery.customer.toLowerCase().includes(search.toLowerCase()) ||
      delivery.destination.toLowerCase().includes(search.toLowerCase());

    const matchesStatus =
      filterStatus === 'All' || delivery.status === filterStatus;

    return matchesSearch && matchesStatus;
  });

  const statusColor = status => {
    switch (status) {
      case 'Delivered': return 'success';
      case 'In Transit': return 'primary';
      case 'Pending': return 'warning';
      case 'Delayed': return 'danger';
      default: return 'secondary';
    }
  };

  const exportReport = () => {
    const headers = [
      'Delivery ID',
      'Order ID',
      'Customer',
      'Farmer',
      'Destination',
      'Courier',
      'Date',
      'Status'
    ];

    const rows = deliveries.map(delivery => [
      delivery.id,
      delivery.order,
      delivery.customer,
      delivery.farmer,
      delivery.destination,
      delivery.courier,
      delivery.date,
      delivery.status
    ]);

    const csv = [headers, ...rows]
      .map(row => row.map(value => `"${value}"`).join(','))
      .join('\n');

    const blob = new Blob([csv], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const link = document.createElement('a');

    link.href = url;
    link.download = 'agrilink-deliveries-report.csv';
    link.click();

    window.URL.revokeObjectURL(url);
  };

  return (
    <div className="container-fluid py-4">
      <div className="d-flex flex-wrap justify-content-between align-items-center mb-4 gap-3">
        <div>
          <h2 className="fw-bold mb-1">Delivery Management</h2>
          <p className="text-muted mb-0">
            Monitor and manage customer deliveries across AgriLink.
          </p>
        </div>

        <button className="btn btn-success" onClick={exportReport}>
          <i className="bi bi-download me-2"></i>
          Export Report
        </button>
      </div>

      <div className="row g-3 mb-4">
        {[
          {
            title: 'Total Deliveries',
            value: deliveries.length,
            icon: 'bi-truck',
            color: 'primary'
          },
          {
            title: 'Delivered',
            value: deliveries.filter(d => d.status === 'Delivered').length,
            icon: 'bi-check-circle',
            color: 'success'
          },
          {
            title: 'In Transit',
            value: deliveries.filter(d => d.status === 'In Transit').length,
            icon: 'bi-box-seam',
            color: 'info'
          },
          {
            title: 'Delayed',
            value: deliveries.filter(d => d.status === 'Delayed').length,
            icon: 'bi-exclamation-triangle',
            color: 'danger'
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
                  placeholder="Search delivery, order, customer or destination..."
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
                <option value="All">All Delivery Statuses</option>
                <option value="Pending">Pending</option>
                <option value="In Transit">In Transit</option>
                <option value="Delivered">Delivered</option>
                <option value="Delayed">Delayed</option>
              </select>
            </div>
          </div>

          <div className="table-responsive">
            <table className="table table-hover align-middle">
              <thead className="table-light">
                <tr>
                  <th>Delivery ID</th>
                  <th>Order ID</th>
                  <th>Customer</th>
                  <th>Destination</th>
                  <th>Courier</th>
                  <th>Date</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>

              <tbody>
                {filteredDeliveries.map(delivery => (
                  <tr key={delivery.id}>
                    <td className="fw-semibold">{delivery.id}</td>
                    <td>{delivery.order}</td>
                    <td>{delivery.customer}</td>
                    <td>{delivery.destination}</td>
                    <td>{delivery.courier}</td>
                    <td>{delivery.date}</td>
                    <td>
                      <span className={`badge bg-${statusColor(delivery.status)}-subtle text-${statusColor(delivery.status)}`}>
                        {delivery.status}
                      </span>
                    </td>
                    <td>
                      <div className="d-flex gap-2">
                        <button
                          className="btn btn-sm btn-outline-primary"
                          title="View details"
                          onClick={() => setSelectedDelivery(delivery)}
                        >
                          <i className="bi bi-eye"></i>
                        </button>

                        <select
                          className="form-select form-select-sm"
                          style={{ minWidth: '125px' }}
                          value={delivery.status}
                          onChange={e => updateStatus(delivery.id, e.target.value)}
                        >
                          <option value="Pending">Pending</option>
                          <option value="In Transit">In Transit</option>
                          <option value="Delivered">Delivered</option>
                          <option value="Delayed">Delayed</option>
                        </select>
                      </div>
                    </td>
                  </tr>
                ))}

                {filteredDeliveries.length === 0 && (
                  <tr>
                    <td colSpan="8" className="text-center text-muted py-4">
                      No deliveries found.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {selectedDelivery && (
        <div
          className="modal show d-block"
          tabIndex="-1"
          style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}
        >
          <div className="modal-dialog modal-dialog-centered">
            <div className="modal-content border-0 shadow">
              <div className="modal-header">
                <h5 className="modal-title fw-bold">Delivery Details</h5>
                <button
                  className="btn-close"
                  onClick={() => setSelectedDelivery(null)}
                ></button>
              </div>

              <div className="modal-body">
                {Object.entries(selectedDelivery).map(([key, value]) => (
                  <div className="d-flex justify-content-between border-bottom py-2" key={key}>
                    <span className="text-muted text-capitalize">
                      {key.replace(/([A-Z])/g, ' $1')}
                    </span>
                    <span className="fw-semibold text-end">{value}</span>
                  </div>
                ))}
              </div>

              <div className="modal-footer">
                <button
                  className="btn btn-secondary"
                  onClick={() => setSelectedDelivery(null)}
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

export default AdminDeliveries;
