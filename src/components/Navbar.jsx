import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="navbar navbar-expand-lg bg-dark navbar-dark px-3">
      <Link className="navbar-brand" to="/dashboard">
        Budget Tracker
      </Link>

      <div className="navbar-nav">
        <Link className="nav-link" to="/dashboard">Dashboard</Link>
        <Link className="nav-link" to="/categories">Categories</Link>
        <Link className="nav-link" to="/budgets">Budgets</Link>
        <Link className="nav-link" to="/expenses">Expenses</Link>
      </div>
    </nav>
  );
}
