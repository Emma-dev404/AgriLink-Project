
import React from 'react';

import {
  Routes,
  Route,
  Outlet,
  Navigate,
} from 'react-router-dom';

import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import 'bootstrap-icons/font/bootstrap-icons.css';

// ==========================================
// PUBLIC WEBSITE
// ==========================================

import Navbar from './components/Navbar';
import Footer from './components/Footer';

import Home from './pages/Home';
import About from './pages/About';
import Marketplace from './pages/MarketPlace';
import ProductDetails from './pages/ProductDetails';
import Contact from './pages/Contact';
import Login from './pages/Login';
import Register from './pages/Register';
import PublicProfile from './pages/Profile';

// ==========================================
// FARMER PORTAL
// ==========================================

import FarmerLayout from './portals/farmer/FarmerLayout';
import FarmerDashboard from './portals/farmer/Dashboard';
import MyProduce from './portals/farmer/MyProduce';
import AddProduce from './portals/farmer/AddProduce';
import EditProduce from './portals/farmer/EditProduce';
import OrdersReceived from './portals/farmer/OrdersReceived';
import FarmerOrderDetails from './portals/farmer/OrderDetails';
import SalesHistory from './portals/farmer/SalesHistory';
import FarmerMessages from './portals/farmer/Messages';
import Reviews from './portals/farmer/Reviews';
import FarmProfile from './portals/farmer/FarmProfile';
import FarmerProfile from './portals/farmer/Profile';

// ==========================================
// BUYER PORTAL
// ==========================================

import BuyerLayout from './portals/buyer/BuyerLayout';
import BuyerDashboard from './portals/buyer/Dashboard';
import BrowseMarketplace from './portals/buyer/BrowseMarketplace';
import BuyerProductDetails from './portals/buyer/ProductDetails';
import Cart from './portals/buyer/Cart';
import Checkout from './portals/buyer/Checkout';
import MyOrders from './portals/buyer/MyOrders';
import BuyerOrderDetails from './portals/buyer/OrderDetails';
import BuyerMessages from './portals/buyer/Messages';
import Favorites from './portals/buyer/Favorites';
import BuyerProfile from './portals/buyer/Profile';

// ==========================================
// SUPPLIER PORTAL
// ==========================================

import SupplierLayout from './portals/supplier/SupplierLayout';
import SupplierDashboard from './portals/supplier/SupplierDashboard';
import SupplierProducts from './portals/supplier/SupplierProducts';
import AddSupplierProduct from './portals/supplier/AddSupplierProduct';
import EditSupplierProduct from './portals/supplier/EditSupplierProduct';
import SupplierOrders from './portals/supplier/SupplierOrders';
import SupplierMessages from './portals/supplier/SupplierMessages';
import SupplierProfile from './portals/supplier/SupplierProfile';

// ==========================================
// ADMINISTRATOR PORTAL
// ==========================================

import AdminLayout from './portals/admin/AdminLayout';
import AdminDashboard from './portals/admin/AdminDashboard';
import AdminUsers from './portals/admin/AdminUsers';
import AdminProducts from './portals/admin/AdminProducts';
import AdminOrders from './portals/admin/AdminOrders';
import AdminPayments from './portals/admin/AdminPayments';
import AdminDeliveries from './portals/admin/AdminDeliveries';
import AdminComplaints from './portals/admin/AdminComplaints';
import AdminReports from './portals/admin/AdminReports';
import AdminAnnouncements from './portals/admin/AdminAnnouncements';
import AdminSettings from './portals/admin/AdminSettings';
import AdminProfile from './portals/admin/AdminProfile';

// ==========================================
// PUBLIC LAYOUT
// ==========================================

function PublicLayout() {
  return (
    <>
      <Navbar />

      <main>
        <Outlet />
      </main>

      <Footer />
    </>
  );
}

// ==========================================
// MAIN APP
// ==========================================

function App() {
  return (
    <Routes>

      {/* ==================================
          PUBLIC WEBSITE ROUTES
      ================================== */}

      <Route element={<PublicLayout />}>

        <Route path="/" element={<Home />} />

        <Route path="/about" element={<About />} />

        <Route path="/marketplace" element={<Marketplace />} />

        <Route path="/product/:id" element={<ProductDetails />} />

        <Route path="/contact" element={<Contact />} />

        <Route path="/login" element={<Login />} />

        <Route path="/register" element={<Register />} />

        <Route path="/profile" element={<PublicProfile />} />

      </Route>

      {/* ==================================
          FARMER PORTAL ROUTES
      ================================== */}

      <Route path="/farmer" element={<FarmerLayout />}>

        <Route index element={<Navigate to="dashboard" replace />} />

        <Route path="dashboard" element={<FarmerDashboard />} />

        <Route path="farm-profile" element={<FarmProfile />} />

        <Route path="produce" element={<MyProduce />} />

        <Route path="produce/add" element={<AddProduce />} />

        <Route path="produce/edit/:id" element={<EditProduce />} />

        <Route path="orders" element={<OrdersReceived />} />

        <Route path="orders/:id" element={<FarmerOrderDetails />} />

        <Route path="sales" element={<SalesHistory />} />

        <Route path="messages" element={<FarmerMessages />} />

        <Route path="reviews" element={<Reviews />} />

        <Route path="profile" element={<FarmerProfile />} />

      </Route>

      {/* ==================================
          BUYER PORTAL ROUTES
      ================================== */}

      <Route path="/buyer" element={<BuyerLayout />}>

        <Route index element={<Navigate to="dashboard" replace />} />

        <Route path="dashboard" element={<BuyerDashboard />} />

        <Route path="marketplace" element={<BrowseMarketplace />} />

        <Route path="marketplace/:id" element={<BuyerProductDetails />} />

        <Route path="cart" element={<Cart />} />

        <Route path="checkout" element={<Checkout />} />

        <Route path="orders" element={<MyOrders />} />

        <Route path="orders/:id" element={<BuyerOrderDetails />} />

        <Route path="messages" element={<BuyerMessages />} />

        <Route path="favorites" element={<Favorites />} />

        <Route path="profile" element={<BuyerProfile />} />

      </Route>

      {/* ==================================
          SUPPLIER PORTAL ROUTES
      ================================== */}

      <Route path="/supplier" element={<SupplierLayout />}>

        <Route index element={<Navigate to="dashboard" replace />} />

        <Route path="dashboard" element={<SupplierDashboard />} />

        <Route path="products" element={<SupplierProducts />} />

        <Route path="products/add" element={<AddSupplierProduct />} />

        <Route path="products/edit/:id" element={<EditSupplierProduct />} />

        <Route path="orders" element={<SupplierOrders />} />

        <Route path="messages" element={<SupplierMessages />} />

        <Route path="profile" element={<SupplierProfile />} />

      </Route>

      {/* ==================================
          ADMINISTRATOR PORTAL ROUTES
      ================================== */}

      <Route path="/admin" element={<AdminLayout />}>

        <Route index element={<Navigate to="dashboard" replace />} />

        <Route path="dashboard" element={<AdminDashboard />} />

        <Route path="users" element={<AdminUsers />} />

        <Route path="products" element={<AdminProducts />} />

        <Route path="orders" element={<AdminOrders />} />

        <Route path="payments" element={<AdminPayments />} />

        <Route path="deliveries" element={<AdminDeliveries />} />

        <Route path="complaints" element={<AdminComplaints />} />

        <Route path="reports" element={<AdminReports />} />

        <Route path="announcements" element={<AdminAnnouncements />} />

        <Route path="settings" element={<AdminSettings />} />
        <Route path="profile" element={<AdminProfile />} />

      </Route>

    </Routes>
  );
}

export default App;
