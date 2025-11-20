import { useState } from "react";
import api from "../api/axios";
import { useNavigate, Link } from "react-router-dom";

export default function Signup() {
  const nav = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const submit = async () => {
    await api.post("/api/auth/signup", { email, password });
    nav("/");
  };

  return (
    <div className="d-flex justify-content-center align-items-center vh-100 bg-light">
      <div className="card p-4" style={{ width: "22rem" }}>
        <h3 className="mb-3 text-center">Signup</h3>

        <input
          className="form-control mb-3"
          placeholder="Email"
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          className="form-control mb-3"
          placeholder="Password"
          type="password"
          onChange={(e) => setPassword(e.target.value)}
        />

        <button className="btn btn-success w-100 mb-3" onClick={submit}>
          Register
        </button>

        <p className="text-center">
          Already have an account?{" "}
          <Link to="/" className="text-primary fw-bold">
            Login
          </Link>
        </p>
      </div>
    </div>
  );
}
