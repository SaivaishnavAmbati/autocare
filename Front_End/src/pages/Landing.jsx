import React, { useContext } from 'react';
import { Link } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { Car, ShieldCheck, Calendar, CreditCard, ChevronRight } from 'lucide-react';

const Landing = () => {
  const { isAuthenticated, authState } = useContext(AuthContext);

  return (
    <div className="landing-page">
      {/* Navigation Header */}
      <header className="landing-nav">
        <div className="landing-nav-container">
          <div className="brand flex-row gap-xs">
            <Car className="brand-icon" />
            <span className="brand-name">VSM AutoCare</span>
          </div>
          <div className="nav-actions">
            {isAuthenticated() ? (
              <Link to="/dashboard" className="btn btn-primary btn-sm">
                Dashboard <ChevronRight size={16} />
              </Link>
            ) : (
              <div className="flex-row gap-sm">
                <Link to="/login" className="btn btn-secondary btn-sm">Sign In</Link>
                <Link to="/register" className="btn btn-primary btn-sm">Register</Link>
              </div>
            )}
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="hero">
        <div className="hero-container text-center">
          <h1 className="hero-title">Simple Vehicle Service Management</h1>
          <p className="hero-subtitle">
            Schedule appointments, track service details, process secure payments, and manage your garage in one unified system.
          </p>
          <div className="hero-buttons mt-md">
            {isAuthenticated() ? (
              <Link to="/dashboard" className="btn btn-primary btn-lg">
                Go to Control Panel
              </Link>
            ) : (
              <div className="flex-row justify-center gap-md">
                <Link to="/login" className="btn btn-primary btn-lg">Get Started</Link>
                <Link to="/register" className="btn btn-secondary btn-lg">Create Account</Link>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="features container">
        <h2 className="text-center section-title">Platform Features</h2>
        <div className="grid-cols-3 mt-lg">
          <div className="feature-card">
            <div className="feature-icon-wrapper">
              <Calendar size={24} />
            </div>
            <h3>Easy Booking</h3>
            <p>Select your vehicle, choose a service package, select a preferred mechanic, and pick a time slot.</p>
          </div>

          <div className="feature-card">
            <div className="feature-icon-wrapper">
              <CreditCard size={24} />
            </div>
            <h3>Secure Payments</h3>
            <p>Review detailed invoices and complete payments using our secure billing gateways with printed receipts.</p>
          </div>

          <div className="feature-card">
            <div className="feature-icon-wrapper">
              <ShieldCheck size={24} />
            </div>
            <h3>Role-Based Access</h3>
            <ul className="role-list">
              <li><strong>Customers</strong> register vehicles, book services, and pay bills.</li>
              <li><strong>Staff & Mechanics</strong> manage jobs and update service statuses.</li>
              <li><strong>Admins</strong> control service packages and configurations.</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Simple Footer */}
      <footer className="landing-footer text-center">
        <div className="container">
          <p>&copy; {new Date().getFullYear()} VSM AutoCare. All rights reserved.</p>
        </div>
      </footer>

      <style>{`
        .landing-page {
          min-height: 100vh;
          display: flex;
          flex-direction: column;
          background-color: #f8fafc;
          color: #0f172a;
        }
        .landing-nav {
          background-color: #ffffff;
          border-bottom: 1px solid #cbd5e1;
          padding: 1rem 0;
        }
        .landing-nav-container {
          max-width: 1200px;
          margin: 0 auto;
          padding: 0 1.5rem;
          display: flex;
          justify-content: space-between;
          align-items: center;
        }
        .brand-icon {
          color: #2563eb;
        }
        .brand-name {
          font-family: var(--font-display);
          font-size: 1.25rem;
          font-weight: 700;
          color: #0f172a;
        }
        .hero {
          background-color: #f1f5f9;
          padding: 5rem 1.5rem;
          border-bottom: 1px solid #cbd5e1;
        }
        .hero-container {
          max-width: 800px;
          margin: 0 auto;
        }
        .hero-title {
          font-size: 3rem;
          font-weight: 800;
          color: #0f172a;
          line-height: 1.15;
          margin-bottom: 1rem;
        }
        .hero-subtitle {
          font-size: 1.15rem;
          color: #475569;
          max-width: 600px;
          margin: 0 auto;
        }
        .section-title {
          font-size: 2rem;
          font-weight: 700;
          color: #0f172a;
          margin-bottom: 2rem;
        }
        .feature-card {
          background: #ffffff;
          border: 1px solid #cbd5e1;
          border-radius: 8px;
          padding: 2rem 1.5rem;
          text-align: center;
          transition: transform 0.2s ease, box-shadow 0.2s ease;
        }
        .feature-card:hover {
          transform: translateY(-2px);
          box-shadow: 0 4px 6px -1px rgba(0,0,0,0.05);
        }
        .feature-icon-wrapper {
          width: 48px;
          height: 48px;
          border-radius: 50%;
          background-color: rgba(37, 99, 235, 0.08);
          color: #2563eb;
          display: flex;
          align-items: center;
          justify-content: center;
          margin: 0 auto 1rem auto;
        }
        .feature-card h3 {
          font-size: 1.15rem;
          font-weight: 600;
          margin-bottom: 0.5rem;
          color: #0f172a;
        }
        .feature-card p {
          font-size: 0.9rem;
          color: #475569;
          line-height: 1.5;
        }
        .role-list {
          list-style: none;
          padding: 0;
          margin: 0.5rem 0 0 0;
          text-align: left;
          font-size: 0.85rem;
          color: #475569;
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
        }
        .role-list li {
          position: relative;
          padding-left: 1.25rem;
        }
        .role-list li::before {
          content: "•";
          color: #2563eb;
          font-weight: bold;
          position: absolute;
          left: 0.25rem;
        }
        .landing-footer {
          margin-top: auto;
          background-color: #ffffff;
          border-top: 1px solid #cbd5e1;
          padding: 1.5rem 0;
          color: #94a3b8;
          font-size: 0.85rem;
        }
        .btn {
          font-family: var(--font-body);
          font-weight: 500;
          font-size: 0.9rem;
          padding: 0.6rem 1.25rem;
          border-radius: 6px;
          border: 1px solid transparent;
          cursor: pointer;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 0.4rem;
          transition: all 0.15s ease;
        }
        .btn-primary {
          background-color: #2563eb;
          color: #ffffff !important;
        }
        .btn-primary:hover {
          background-color: #1d4ed8;
        }
        .btn-secondary {
          background-color: #ffffff;
          border: 1px solid #cbd5e1;
          color: #475569 !important;
        }
        .btn-secondary:hover {
          background-color: #f1f5f9;
          color: #0f172a !important;
        }
        .btn-sm {
          padding: 0.4rem 0.8rem;
          font-size: 0.8rem;
        }
        .btn-lg {
          padding: 0.75rem 1.5rem;
          font-size: 1rem;
        }
        @media (max-width: 768px) {
          .hero-title {
            font-size: 2.25rem;
          }
        }
      `}</style>
    </div>
  );
};

export default Landing;
