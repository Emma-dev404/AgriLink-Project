
import React, { useMemo, useState } from 'react';

function SalesHistory() {
  const [search, setSearch] = useState('');
  const [period, setPeriod] = useState('All');

  const sales = [
    { id: 'SL001', order: 'AG003', buyer: 'Sunrise Hotels', product: 'Fresh Cabbages', quantity: '80 pieces', amount: 3600, method: 'M-Pesa', date: '2026-12-08', status: 'Paid' },
    { id: 'SL002', order: 'AG006', buyer: 'Green Basket Supermarket', product: 'Red Tomatoes', quantity: '100 kg', amount: 8000, method: 'Bank Transfer', date: '2026-12-07', status: 'Paid' },
    { id: 'SL003', order: 'AG007', buyer: 'Fresh Mart Retailers', product: 'Fresh Carrots', quantity: '50 kg', amount: 3000, method: 'M-Pesa', date: '2026-12-05', status: 'Paid' },
    { id: 'SL004', order: 'AG008', buyer: 'County Fresh Produce', product: 'Fresh Bananas', quantity: '30 bunches', amount: 3000, method: 'Cash', date: '2026-11-25', status: 'Paid' },
    { id: 'SL005', order: 'AG009', buyer: 'Uasin Gishu Grain Traders', product: 'Dry Maize', quantity: '200 kg', amount: 15000, method: 'Bank Transfer', date: '2026-11-18', status: 'Paid' },
    { id: 'SL006', order: 'AG010', buyer: 'Nakuru Fresh Stores', product: 'Irish Potatoes', quantity: '100 kg', amount: 7000, method: 'M-Pesa', date: '2026-10-12', status: 'Pending' },
    { id: 'SL007', order: 'AG011', buyer: 'Green Basket Supermarket', product: 'Red Tomatoes', quantity: '60 kg', amount: 4800, method: 'M-Pesa', date: '2026-10-05', status: 'Paid' },
    { id: 'SL008', order: 'AG012', buyer: 'Sunrise Hotels', product: 'Fresh Carrots', quantity: '40 kg', amount: 2400, method: 'Bank Transfer', date: '2026-09-20', status: 'Paid' }
  ];

  const filteredSales = useMemo(() => {
    return sales.filter(sale => {
      const searchMatch =
        sale.id.toLowerCase().includes(search.toLowerCase()) ||
        sale.order.toLowerCase().includes(search.toLowerCase()) ||
        sale.buyer.toLowerCase().includes(search.toLowerCase()) ||
        sale.product.toLowerCase().includes(search.toLowerCase());

      const saleMonth = sale.date.slice(0, 7);
      const now = new Date();
      const currentMonth = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}`;

      let periodMatch = true;

      if (period === 'This Month') {
        periodMatch = saleMonth === currentMonth;
      } else if (period === 'Last 30 Days') {
        const saleDate = new Date(`${sale.date}T00:00:00`);
        const daysAgo = (now - saleDate) / (1000 * 60 * 60 * 24);
        periodMatch = daysAgo >= 0 && daysAgo <= 30;
      } else if (period === 'This Year') {
        periodMatch = sale.date.startsWith(String(now.getFullYear()));
      }

      return searchMatch && periodMatch;
    });
  }, [search, period]);

  const totalSales = sales.reduce((sum, sale) => sum + sale.amount, 0);
  const paidSales = sales
    .filter(sale => sale.status === 'Paid')
    .reduce((sum, sale) => sum + sale.amount, 0);
  const pendingSales = sales
    .filter(sale => sale.status === 'Pending')
    .reduce((sum, sale) => sum + sale.amount, 0);

  const formatCurrency = amount =>
    `KES ${amount.toLocaleString('en-KE')}`;

  return (
    <div className="container-fluid p-3 p-md-4">

      {/* HEADER */}
      <div className="d-flex flex-wrap justify-content-between align-items-center gap-3 mb-4">
        <div>
          <h3 className="fw-bold mb-1">Sales History</h3>
          <p className="text-muted mb-0">
            Track your sales, earnings and payment transactions.
          </p>
        </div>

        <button
          className="btn btn-outline-success"
          onClick={() => window.print()}
        >
          <i className="bi bi-download me-2"></i>
          Print Sales Report
        </button>
      </div>

      {/* SUMMARY CARDS */}
      <div className="row g-3 mb-4">
        <div className="col-md-4">
          <div className="card border-0 shadow-sm h-100">
            <div className="card-body p-4">
              <div className="d-flex justify-content-between">
                <div>
                  <p className="text-muted mb-2">Total Sales</p>
                  <h4 className="fw-bold">{formatCurrency(totalSales)}</h4>
                  <small className="text-muted">All recorded transactions</small>
                </div>
                <i className="bi bi-graph-up-arrow fs-2 text-success"></i>
              </div>
            </div>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card border-0 shadow-sm h-100">
            <div className="card-body p-4">
              <div className="d-flex justify-content-between">
                <div>
                  <p className="text-muted mb-2">Paid Earnings</p>
                  <h4 className="fw-bold text-success">{formatCurrency(paidSales)}</h4>
                  <small className="text-muted">Payments received</small>
                </div>
                <i className="bi bi-wallet2 fs-2 text-success"></i>
              </div>
            </div>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card border-0 shadow-sm h-100">
            <div className="card-body p-4">
              <div className="d-flex justify-content-between">
                <div>
                  <p className="text-muted mb-2">Pending Payments</p>
                  <h4 className="fw-bold text-warning">{formatCurrency(pendingSales)}</h4>
                  <small className="text-muted">Awaiting payment</small>
                </div>
                <i className="bi bi-hourglass-split fs-2 text-warning"></i>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* FILTERS */}
      <div className="card border-0 shadow-sm mb-4">
        <div className="card-body p-3">
          <div className="row g-3">
            <div className="col-md-8">
              <div className="input-group">
                <span className="input-group-text bg-white">
                  <i className="bi bi-search"></i>
                </span>
                <input
                  type="text"
                  className="form-control"
                  placeholder="Search by sale ID, order, buyer or product..."
                  value={search}
                  onChange={e => setSearch(e.target.value)}
                />
              </div>
            </div>

            <div className="col-md-4">
              <select
                className="form-select"
                value={period}
                onChange={e => setPeriod(e.target.value)}
              >
                <option value="All">All Time</option>
                <option value="This Month">This Month</option>
                <option value="Last 30 Days">Last 30 Days</option>
                <option value="This Year">This Year</option>
              </select>
            </div>
          </div>
        </div>
      </div>

      {/* SALES TABLE */}
      <div className="card border-0 shadow-sm">
        <div className="card-header bg-white border-0 p-4">
          <h5 className="fw-bold mb-0">Transaction Records</h5>
          <small className="text-muted">
            {filteredSales.length} transaction(s) found
          </small>
        </div>

        <div className="table-responsive">
          <table className="table align-middle table-hover mb-0">
            <thead className="table-light">
              <tr>
                <th className="px-4 py-3">Sale ID</th>
                <th>Buyer</th>
                <th>Product</th>
                <th>Quantity</th>
                <th>Amount</th>
                <th>Payment Method</th>
                <th>Date</th>
                <th>Status</th>
              </tr>
            </thead>

            <tbody>
              {filteredSales.length > 0 ? (
                filteredSales.map(sale => (
                  <tr key={sale.id}>
                    <td className="px-4 fw-semibold text-success">
                      {sale.id}
                      <small className="d-block text-muted">{sale.order}</small>
                    </td>
                    <td>{sale.buyer}</td>
                    <td>{sale.product}</td>
                    <td>{sale.quantity}</td>
                    <td className="fw-semibold">
                      {formatCurrency(sale.amount)}
                    </td>
                    <td>{sale.method}</td>
                    <td>{new Date(`${sale.date}T00:00:00`).toLocaleDateString('en-KE')}</td>
                    <td>
                      <span className={`badge bg-${sale.status === 'Paid' ? 'success' : 'warning'}-subtle text-${sale.status === 'Paid' ? 'success' : 'warning'} px-3 py-2`}>
                        {sale.status}
                      </span>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="8" className="text-center py-5">
                    <i className="bi bi-receipt display-5 text-muted"></i>
                    <p className="text-muted mt-3 mb-0">
                      No sales transactions found.
                    </p>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="card-footer bg-white border-0 p-3">
          <small className="text-muted">
            Showing {filteredSales.length} of {sales.length} sample transactions
          </small>
        </div>
      </div>

    </div>
  );
}

export default SalesHistory;
