import { useEffect, useState } from "react";
import api from "../api/axios";
import Navbar from "../components/Navbar";

export default function Expenses() {
  const [categories, setCategories] = useState([]);
  const [categoryId, setCategoryId] = useState("");
  const [amount, setAmount] = useState("");
  const [date, setDate] = useState("");

  const submit = async () => {
    await api.post("/api/expenses", { categoryId, amount, date });
    alert("Expense Added");
  };

  const load = async () => {
    const res = await api.get("/api/categories");
    setCategories(res.data);
  };

  useEffect(() => { load(); }, []);

  return (
    <>
      <Navbar />
      <div className="container mt-4">
        <h3 className="mb-3">Add Expense</h3>

        <select
          className="form-select mb-2"
          onChange={(e) => setCategoryId(e.target.value)}
        >
          <option>Select Category</option>
          {categories.map((c) => (
            <option key={c._id} value={c._id}>{c.name}</option>
          ))}
        </select>

        <input
          type="number"
          className="form-control mb-2"
          placeholder="Amount"
          onChange={(e) => setAmount(e.target.value)}
        />

        <input
          type="date"
          className="form-control mb-3"
          onChange={(e) => setDate(e.target.value)}
        />

        <button className="btn btn-primary w-100" onClick={submit}>
          Add Expense
        </button>
      </div>
    </>
  );
}
