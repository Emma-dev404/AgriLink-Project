
import React from 'react';

function AdminReports() {
  const reports = [
    {
      title: 'User Registration Report',
      description: 'Overview of farmers, buyers, suppliers and other registered users.',
      icon: 'bi-people',
      color: 'primary',
      date: 'December 2026'
    },
    {
      title: 'Product Performance Report',
      description: 'Review product listings, categories and product approvals.',
      icon: 'bi-box-seam',
      color: 'success',
      date: 'December 2026'
    },
    {
      title: 'Orders Report',
      description: 'Track order volumes, completed orders and cancellations.',
      icon: 'bi-cart-check',
      color: 'warning',
      date: 'December 2026'
    },
    {
      title: 'Payments Report',
      description: 'Review successful, pending, failed and refunded transactions.',
      icon: 'bi-credit-card',
      color: 'info',
      date: 'December 2026'
    },
    {
      title: 'Delivery Report',
      description: 'Monitor delivery performance, delays and completed deliveries.',
      icon: 'bi-truck',
      color: 'danger',
      date: 'December 2026'
    },
    {
      title: 'Complaints Report',
      description: 'Analyze customer complaints and resolution progress.',
      icon: 'bi-chat-left-text',
      color: 'secondary',
      date: 'December 2026'
    }
  ];

  const stats = [
    { title: 'Registered Users', value: '1,250', change: '+12%', icon: 'bi-people', color: 'primary' },
    { title: 'Products Listed', value: '860', change: '+8%', icon: 'bi-box-seam', color: 'success' },
    { title: 'Total Orders', value: '2,430', change: '+18%', icon: 'bi-cart-check', color: 'warning' },
    { title: 'Revenue', value: 'KES 850K', change: '+15%', icon: 'bi-cash-stack', color: 'info' }
  ];

  const downloadReport = (title) => {
    const content = [
      'AgriLink Administrator Report',
      `Report: ${title}`,
      `Generated: ${new Date().toLocaleDateString()}`,
      '',
      'This is a demonstration report.',
      'Connect the Django backend to generate reports from actual platform records.'
    ].join('\n');

    const blob = new Blob([content], { type: 'text/plain' });
    const url = window.URL.createObjectURL(blob);
    const link = document.createElement('a');

    link.href = url;
    link.download = `${title.toLowerCase().replaceAll(' ', '-')}.txt`;
    link.click();

    window.URL.revokeObjectURL(url);
  };

  return (
    <div className="container-fluid py-4">
      <div className="mb-4">
        <h2 className="fw-bold mb-1">Reports & Analytics</h2>
        <p className="text-muted mb-0">
          View platform performance and generate administrative reports.
        </p>
      </div>

      <div className="row g-3 mb-4">
        {stats.map((stat, index) => (
          <div className="col-md-6 col-xl-3" key={index}>
            <div className="card border-0 shadow-sm h-100">
              <div className="card-body">
                <div className="d-flex justify-content-between align-items-center mb-3">
                  <span className="text-muted">{stat.title}</span>
                  <div className={`bg-${stat.color} bg-opacity-10 text-${stat.color} rounded-3 p-2`}>
                    <i className={`bi ${stat.icon} fs-5`}></i>
                  </div>
                </div>
                <h3 className="fw-bold mb-1">{stat.value}</h3>
                <small className="text-success">
                  <i className="bi bi-graph-up-arrow me-1"></i>
                  {stat.change} this month
                </small>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="card border-0 shadow-sm mb-4">
        <div className="card-body">
          <div className="d-flex justify-content-between align-items-center mb-3">
            <div>
              <h5 className="fw-bold mb-1">Platform Overview</h5>
              <p className="text-muted small mb-0">Demonstration performance indicators</p>
            </div>
            <span className="badge bg-success-subtle text-success">Monthly</span>
          </div>

          <div className="row g-4">
            <div className="col-md-6">
              <div className="p-3 bg-light rounded">
                <div className="d-flex justify-content-between mb-2">
                  <span className="fw-semibold">Order completion</span>
                  <span className="fw-bold">85%</span>
                </div>
                <div className="progress" style={{ height: '10px' }}>
                  <div className="progress-bar bg-success" style={{ width: '85%' }}></div>
                </div>
              </div>
            </div>

            <div className="col-md-6">
              <div className="p-3 bg-light rounded">
                <div className="d-flex justify-content-between mb-2">
                  <span className="fw-semibold">Product approval</span>
                  <span className="fw-bold">92%</span>
                </div>
                <div className="progress" style={{ height: '10px' }}>
                  <div className="progress-bar bg-primary" style={{ width: '92%' }}></div>
                </div>
              </div>
            </div>

            <div className="col-md-6">
              <div className="p-3 bg-light rounded">
                <div className="d-flex justify-content-between mb-2">
                  <span className="fw-semibold">Successful payments</span>
                  <span className="fw-bold">96%</span>
                </div>
                <div className="progress" style={{ height: '10px' }}>
                  <div className="progress-bar bg-info" style={{ width: '96%' }}></div>
                </div>
              </div>
            </div>

            <div className="col-md-6">
              <div className="p-3 bg-light rounded">
                <div className="d-flex justify-content-between mb-2">
                  <span className="fw-semibold">Delivery success</span>
                  <span className="fw-bold">88%</span>
                </div>
                <div className="progress" style={{ height: '10px' }}>
                  <div className="progress-bar bg-warning" style={{ width: '88%' }}></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="mb-3">
        <h5 className="fw-bold mb-1">Available Reports</h5>
        <p className="text-muted small">Select a report to download its demonstration file.</p>
      </div>

      <div className="row g-3">
        {reports.map((report, index) => (
          <div className="col-md-6 col-xl-4" key={index}>
            <div className="card border-0 shadow-sm h-100">
              <div className="card-body d-flex flex-column">
                <div className="d-flex align-items-center mb-3">
                  <div className={`bg-${report.color} bg-opacity-10 text-${report.color} rounded-3 p-3 me-3`}>
                    <i className={`bi ${report.icon} fs-4`}></i>
                  </div>
                  <div>
                    <h6 className="fw-bold mb-1">{report.title}</h6>
                    <small className="text-muted">{report.date}</small>
                  </div>
                </div>

                <p className="text-muted small flex-grow-1">{report.description}</p>

                <button
                  className="btn btn-outline-success w-100"
                  onClick={() => downloadReport(report.title)}
                >
                  <i className="bi bi-download me-2"></i>
                  Download Report
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="alert alert-info mt-4 mb-0">
        <i className="bi bi-info-circle me-2"></i>
        These figures are demonstration data. Actual reports will use information retrieved from the AgriLink Django backend.
      </div>
    </div>
  );
}

export default AdminReports;
