import { Routes, Route } from "react-router-dom";

// Layouts
import Layout2 from "./Pages/Layout2.jsx";
import Layout from "./Pages/Layout.jsx";



// Public pages
import Home1 from "./Pages/Home1.jsx";     // updated homepage
import About from "./Pages/About.jsx";
import Register from "./Pages/auth/Register.jsx";
import Login from "./Pages/auth/Login.jsx";
import ForgotPassword from "./Pages/auth/ForgotPassword.jsx";
import NotFound from "./Pages/NotFound.jsx";
import Contact from "./Pages/Contact.jsx";

// Borrower pages
import BorrowerDashboard from "./Pages/borrower/BorrowerDashboard.jsx";
import LoanRequest from "./Pages/borrower/LoanRequest.jsx";
import LoanStatus from "./Pages/borrower/LoanStatus.jsx";
import Repayment from "./Pages/borrower/Repayment.jsx";

// Lender pages
import LenderDashboard from "./Pages/lender/LenderDashboard.jsx";
import Earnings from "./Pages/lender/Earnings.jsx";
import LoanDetails from "./Pages/lender/LoanDetails.jsx";
import Marketplace from "./Pages/lender/Marketplace.jsx";
import Portfolio from "./Pages/lender/Portfolio.jsx";

// Admin pages
import AdminDashboard from "./Pages/admin/AdminDashboard.jsx";
import AdminSettings from "./Pages/admin/AdminSettings.jsx";
import Loans from "./Pages/admin/Loans.jsx";
import Reports from "./Pages/admin/Reports.jsx";
import Transactions from "./Pages/admin/Transactions.jsx";
import Users from "./Pages/admin/Users.jsx";

// Profile pages
import Profile from "./Pages/profile/Profile.jsx";
import Wallet from "./Pages/profile/Wallet.jsx";
import KYC from "./Pages/profile/KYC.jsx";
import Settings from "./Pages/profile/Settings.jsx";

// Components (guards)
import ProtectedRoute from "./components/ProtectedRoute.jsx";
import RoleRoute from "./components/RoleRoute.jsx";

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />} >
        {/* ===== Public Pages ===== */}
        <Route path="/" element={<Home1 />} />
        <Route path="/about" element={<About />} />
        </Route>
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/forgot" element={<ForgotPassword />} />
        {/* ⚡ Marketplace can be browsed by guests */}
        <Route path="/marketplace" element={<Marketplace />} />
        
        <Route path="*" element={<NotFound />} />

        {/* ===== Protected Pages (Requires Auth) ===== */}
        <Route element={<ProtectedRoute />}>
          {/* Profile (User) */}
          <Route element={<Layout2 />}>
          <Route path="/profile" element={<Profile />} />
          
          <Route path="/profile/wallet" element={<Wallet />} />
         
          <Route path="/profile/kyc" element={<KYC />} />
          
          <Route path="/profile/settings" element={<Settings />} />
          </Route>
{/* Borrower */}
<Route element={<RoleRoute allow={['borrower']} />}>
  <Route element={<Layout2 role="borrower" />}>
    <Route path="/borrower" element={<BorrowerDashboard />} />
    <Route path="/borrower/request" element={<LoanRequest />} />
    <Route path="/borrower/status" element={<LoanStatus />} />
    <Route path="/borrower/repay" element={<Repayment />} />
    <Route path="/borrower/wallet" element={<Wallet />} />
    <Route path="/borrower/settings" element={<Settings />} />
    <Route path="/borrower/profile" element={<Profile />} />
    
    
  </Route>
</Route>

{/* Lender */}
<Route element={<RoleRoute allow={['lender']} />}>
  <Route element={<Layout2 role="lender" />}>
    <Route path="/lender" element={<LenderDashboard />} />
    <Route path="/lender/marketplace" element={<Marketplace />} />
    <Route path="/lender/details" element={<LoanDetails />} />
    <Route path="/lender/portfolio" element={<Portfolio />} />
    <Route path="/lender/earnings" element={<Earnings />} />
    <Route path="/lender/wallet" element={<Wallet />} />
    <Route path="/lender/settings" element={<Settings />} />
    <Route path="/lender/profile" element={<Profile />} />
  </Route>
 
</Route>

{/* Admin */}
<Route element={<RoleRoute allow={['admin']} />}>
  <Route element={<Layout2 role="admin" />}>
    <Route path="/admin" element={<AdminDashboard />} />
    <Route path="/admin/users" element={<Users />} />
    <Route path="/admin/loans" element={<Loans />} />
    <Route path="/admin/transactions" element={<Transactions />} />
    <Route path="/admin/reports" element={<Reports />} />
    <Route path="/admin/settings" element={<AdminSettings />} />
    <Route path="/admin/profile" element={<Profile />} />

  </Route>
</Route>

        </Route>
      
    </Routes>
  );
}



/*import { Routes, Route } from "react-router-dom";

// Layouts

import Layout1 from "./Pages/Layout1.jsx";

// Public pages
import Home from "./Pages/Home.jsx";
import About from "./Pages/About.jsx";
import Register from "./Pages/auth/Register.jsx";
import Login from "./Pages/auth/Login.jsx";
import ForgotPassword from "./Pages/auth/ForgotPassword.jsx";
import NotFound from "./Pages/NotFound.jsx";

// Borrower pages
import BorrowerDashboard from "./Pages/borrower/BorrowerDashboard.jsx";
import LoanRequest from "./Pages/borrower/LoanRequest.jsx";
import LoanStatus from "./Pages/borrower/LoanStatus.jsx";
import Repayment from "./Pages/borrower/Repayment.jsx";

// Lender pages
import LenderDashboard from "./Pages/lender/LenderDashboard.jsx";
import Earnings from "./Pages/lender/Earnings.jsx";
import LoanDetails from "./Pages/lender/LoanDetails.jsx";
import Marketplace from "./Pages/lender/Marketplace.jsx";
import Portfolio from "./Pages/lender/Portfolio.jsx";

// Admin pages
import AdminDashboard from "./Pages/admin/AdminDashboard.jsx";
import AdminSettings from "./Pages/admin/AdminSettings.jsx";
import Loans from "./Pages/admin/Loans.jsx";
import Reports from "./Pages/admin/Reports.jsx";
import Transactions from "./Pages/admin/Transactions.jsx";
import Users from "./Pages/admin/Users.jsx";

// Profile pages
import Profile from "./Pages/profile/Profile.jsx";
import Wallet from "./Pages/profile/Wallet.jsx";
import KYC from "./Pages/profile/KYC.jsx";
import Settings from "./Pages/profile/Settings.jsx";

// Components (guards)
import ProtectedRoute from "./components/ProtectedRoute.jsx";
import RoleRoute from "./components/RoleRoute.jsx";

export default function App() {
  return (
    <Routes>
 
        <Route element={<Layout1 />}>

          {/* Public pages /}
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/register" element={<Register />} />
          <Route path="/login" element={<Login />} />
          <Route path="/forgot" element={<ForgotPassword />} />
          <Route path="*" element={<NotFound />} />

          {/* Protected pages *}
          <Route element={<ProtectedRoute />}>

            {/* Profile (User) *}
            <Route path="/profile" element={<Profile />} />
            <Route path="/profile/wallet" element={<Wallet />} />
            <Route path="/profile/kyc" element={<KYC />} />
            <Route path="/profile/settings" element={<Settings />} />

            {/* Borrower routes *}
            <Route element={<RoleRoute allow={['borrower']} />}>
              <Route path="/borrower" element={<BorrowerDashboard />} />
              <Route path="/borrower/request" element={<LoanRequest />} />
              <Route path="/borrower/status" element={<LoanStatus />} />
              <Route path="/borrower/repay" element={<Repayment />} />
            </Route>

            {/* Lender routes *}
            <Route element={<RoleRoute allow={['lender']} />}>
              <Route path="/lender" element={<LenderDashboard />} />
              <Route path="/lender/marketplace" element={<Marketplace />} />
              <Route path="/lender/details" element={<LoanDetails />} />
              <Route path="/lender/portfolio" element={<Portfolio />} />
              <Route path="/lender/earnings" element={<Earnings />} />
            </Route>

            {/* Admin routes *}
            <Route element={<RoleRoute allow={['admin']} />}>
              <Route path="/admin" element={<AdminDashboard />} />
              <Route path="/admin/users" element={<Users />} />
              <Route path="/admin/loans" element={<Loans />} />
              <Route path="/admin/transactions" element={<Transactions />} />
              <Route path="/admin/reports" element={<Reports />} />
              <Route path="/admin/settings" element={<AdminSettings />} />
            </Route>

          </Route>
        </Route>
     
    </Routes>
  );
}
*/

/* src/App.jsx
import { Routes, Route } from "react-router-dom";

// Layout
import Layout1 from "./Pages/Layout1.jsx";

// Public pages
import Marketplace from "./Pages/lender/Marketplace.jsx";
import About from "./Pages/About.jsx";
import Register from "./Pages/auth/Register.jsx";
import Login from "./Pages/auth/Login.jsx";
import ForgotPassword from "./Pages/auth/ForgotPassword.jsx";
import NotFound from "./Pages/NotFound.jsx";

// Borrower pages
import BorrowerDashboard from "./Pages/borrower/BorrowerDashboard.jsx";
import LoanRequest from "./Pages/borrower/LoanRequest.jsx";
import LoanStatus from "./Pages/borrower/LoanStatus.jsx";
import Repayment from "./Pages/borrower/Repayment.jsx";

// Lender pages
import LenderDashboard from "./Pages/lender/LenderDashboard.jsx";
import Earnings from "./Pages/lender/Earnings.jsx";
import LoanDetails from "./Pages/lender/LoanDetails.jsx";
import Portfolio from "./Pages/lender/Portfolio.jsx";

// Admin pages
import AdminDashboard from "./Pages/admin/AdminDashboard.jsx";
import AdminSettings from "./Pages/admin/AdminSettings.jsx";
import Loans from "./Pages/admin/Loans.jsx";
import Reports from "./Pages/admin/Reports.jsx";
import Transactions from "./Pages/admin/Transactions.jsx";
import Users from "./Pages/admin/Users.jsx";

// Profile pages
import Profile from "./Pages/profile/Profile.jsx";
import Wallet from "./Pages/profile/Wallet.jsx";
import KYC from "./Pages/profile/KYC.jsx";
import Settings from "./Pages/profile/Settings.jsx";

// Guards
import ProtectedRoute from "./components/ProtectedRoute.jsx";
import RoleRoute from "./components/RoleRoute.jsx";

export default function App() {
  return (
    <Routes>
      <Route element={<Layout1 />}>
        {/* Public pages *}
        <Route path="/" element={<Marketplace />} />
        <Route path="/about" element={<About />} />
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login />} />
        <Route path="/forgot" element={<ForgotPassword />} />
        <Route path="*" element={<NotFound />} />

        {/* Protected pages *}
        <Route element={<ProtectedRoute />}>
          {/* Profile *}
          <Route path="/profile" element={<Profile />} />
          <Route path="/profile/wallet" element={<Wallet />} />
          <Route path="/profile/kyc" element={<KYC />} />
          <Route path="/profile/settings" element={<Settings />} />

          {/* Borrower *}
          <Route element={<RoleRoute allow={['borrower']} />}>
            <Route path="/borrower" element={<BorrowerDashboard />} />
            <Route path="/borrower/request" element={<LoanRequest />} />
            <Route path="/borrower/status" element={<LoanStatus />} />
            <Route path="/borrower/repay" element={<Repayment />} />
          </Route>

          {/* Lender *}
          <Route element={<RoleRoute allow={['lender']} />}>
            <Route path="/lender" element={<LenderDashboard />} />
            <Route path="/lender/details" element={<LoanDetails />} />
            <Route path="/lender/portfolio" element={<Portfolio />} />
            <Route path="/lender/earnings" element={<Earnings />} />
          </Route>

          {/* Admin *}
          <Route element={<RoleRoute allow={['admin']} />}>
            <Route path="/admin" element={<AdminDashboard />} />
            <Route path="/admin/users" element={<Users />} />
            <Route path="/admin/loans" element={<Loans />} />
            <Route path="/admin/transactions" element={<Transactions />} />
            <Route path="/admin/reports" element={<Reports />} />
            <Route path="/admin/settings" element={<AdminSettings />} />
          </Route>
        </Route>
      </Route>
    </Routes>
  );
}


/*
// src/App.jsx
import { Routes, Route } from "react-router-dom";

// Layout
import LenderLayout from "./Pages/lender/LenderLayout.jsx";
import Layout1 from "./Pages/Layout1.jsx";

// Public pages
import Home from "./Pages/Home.jsx";
import About from "./Pages/About.jsx";
import Register from "./Pages/auth/Register.jsx";
import Login from "./Pages/auth/Login.jsx";
import ForgotPassword from "./Pages/auth/ForgotPassword.jsx";
import NotFound from "./Pages/NotFound.jsx";

// Borrower pages
import BorrowerDashboard from "./Pages/borrower/BorrowerDashboard.jsx";
import LoanRequest from "./Pages/borrower/LoanRequest.jsx";
import LoanStatus from "./Pages/borrower/LoanStatus.jsx";
import Repayment from "./Pages/borrower/Repayment.jsx";

// Lender pages
import LenderDashboard from "./Pages/lender/LenderDashboard.jsx";
import Marketplace from "./Pages/lender/Marketplace.jsx";
import LoanDetails from "./Pages/lender/LoanDetails.jsx";
import Portfolio from "./Pages/lender/Portfolio.jsx";
import Earnings from "./Pages/lender/Earnings.jsx";

// Admin pages
import AdminDashboard from "./Pages/admin/AdminDashboard.jsx";
import AdminSettings from "./Pages/admin/AdminSettings.jsx";
import Loans from "./Pages/admin/Loans.jsx";
import Reports from "./Pages/admin/Reports.jsx";
import Transactions from "./Pages/admin/Transactions.jsx";
import Users from "./Pages/admin/Users.jsx";

// Profile pages
import Profile from "./Pages/profile/Profile.jsx";
import Wallet from "./Pages/profile/Wallet.jsx";
import KYC from "./Pages/profile/KYC.jsx";
import Settings from "./Pages/profile/Settings.jsx";

// Guards
import ProtectedRoute from "./components/ProtectedRoute.jsx";
import RoleRoute from "./components/RoleRoute.jsx";

export default function App() {
  return (
    <Routes>
      <Route element={<Layout1 />}>
        {/* Public pages *}
        <Route path="/" element={<Marketplace />} /> {/* 👈 guests land on Marketplace directly *}
        <Route path="/about" element={<About />} />
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login />} />
        <Route path="/forgot" element={<ForgotPassword />} />
        <Route path="*" element={<NotFound />} />

        {/* Protected pages *}
        <Route element={<ProtectedRoute />}>
          {/* Profile *}
          <Route path="/profile" element={<Profile />} />
          <Route path="/profile/wallet" element={<Wallet />} />
          <Route path="/profile/kyc" element={<KYC />} />
          <Route path="/profile/settings" element={<Settings />} />

          {/* Borrower routes *}
          <Route element={<RoleRoute allow={["borrower"]} />}>
            <Route path="/borrower" element={<BorrowerDashboard />} />
            <Route path="/borrower/request" element={<LoanRequest />} />
            <Route path="/borrower/status" element={<LoanStatus />} />
            <Route path="/borrower/repay" element={<Repayment />} />
          </Route>

          {/* Lender routes *}
          <Route element={<RoleRoute allow={["lender"]} />}>
          <Route element={<LenderLayout />}>
            <Route path="/lender" element={<LenderDashboard />} />
            <Route path="/marketplace" element={<Marketplace />} /> {/* 👈 lender marketplace *}
            <Route path="/lender/details" element={<LoanDetails />} />
            <Route path="/lender/portfolio" element={<Portfolio />} />
            <Route path="/lender/earnings" element={<Earnings />} />
          </Route>
          </Route>

          {/* Admin routes *}
          <Route element={<RoleRoute allow={["admin"]} />}>
            <Route path="/admin" element={<AdminDashboard />} />
            <Route path="/admin/users" element={<Users />} />
            <Route path="/admin/loans" element={<Loans />} />
            <Route path="/admin/transactions" element={<Transactions />} />
            <Route path="/admin/reports" element={<Reports />} />
            <Route path="/admin/settings" element={<AdminSettings />} />
          </Route>
        </Route>
      </Route>
    </Routes>
  );
}
*/