import { useState } from "react";
import Users from "./pages/Users";
import Expenses from "./pages/Expenses";
import "./App.css"
type Page = "users" | "expenses";

function App() {
  const [currentPage, setCurrentPage] =
    useState<Page>("users");

  return (
    <div className="app">

      {/* ================= NAVBAR ================= */}

      <nav className="navbar">

        <div className="navbar-inner">

          <div className="brand">

            <div className="brand-logo">
              ⚡
            </div>

            <div className="brand-text">
              <h2>React Tasks</h2>
              <span>Management Portal</span>
            </div>

          </div>

          <div className="nav-links">

            <button
              className={
                currentPage === "users"
                  ? "nav-link active"
                  : "nav-link"
              }
              onClick={() =>
                setCurrentPage("users")
              }
            >
              <span>👥</span>
              Users
            </button>

            <button
              className={
                currentPage === "expenses"
                  ? "nav-link active"
                  : "nav-link"
              }
              onClick={() =>
                setCurrentPage("expenses")
              }
            >
              <span>💰</span>
              Expenses
            </button>

          </div>

          <div className="profile">

            <div className="profile-avatar">
              SP
            </div>

            <div className="profile-info">
              <strong>Admin</strong>
              <span>Dashboard</span>
            </div>

          </div>

        </div>

      </nav>

      {/* ================= MAIN ================= */}

      <main className="main-content">

        {currentPage === "users" && (
          <Users />
        )}

        {currentPage === "expenses" && (
          <Expenses />
        )}

      </main>

      {/* ================= FOOTER ================= */}

      <footer className="footer">

        <div className="footer-inner">

          <div className="footer-brand">

            <div className="footer-logo">
              ⚡
            </div>

            <div>
              <strong>React Tasks</strong>
              <p>
                React + TypeScript Application
              </p>
            </div>

          </div>

          <div className="footer-links">

            <button
              onClick={() =>
                setCurrentPage("users")
              }
            >
              Users
            </button>

            <button
              onClick={() =>
                setCurrentPage("expenses")
              }
            >
              Expenses
            </button>

          </div>

          <div className="footer-copy">
            © 2026 React Tasks
          </div>

        </div>

      </footer>

    </div>
  );
}

export default App;