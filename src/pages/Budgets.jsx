import { useEffect, useState } from "react";
import api from "../api/axios";
import Navbar from "../components/Navbar";

export default function Budgets() {
  const [categories, setCategories] = useState([]);
  const [month, setMonth] = useState("2025-01");
  const [input, setInput] = useState({});

  const load = async () => {
    const res = await api.get("/api/categories");
    setCategories(res.data);
  };

  const save = async (categoryId) => {
    await api.post("/api/budgets", {
      categoryId,
      month,
      limit: input[categoryId],
    });
    alert("Budget saved!");
  };

  useEffect(() => { load(); }, []);

  return (
    <>
      <Navbar />
      <div className="container mt-4">
        <h3 className="mb-3">Budgets</h3>

        <input
          type="month"
          className="form-control w-25 mb-3"
          value={month}
          onChange={(e) => setMonth(e.target.value)}
        />

        {categories.map((c) => (
          <div key={c._id} className="card p-3 mb-2">
            <strong>{c.name}</strong>

            <div className="d-flex gap-2 mt-2">
              <input
                type="number"
                className="form-control"
                placeholder="Monthly limit"
                onChange={(e) =>
                  setInput({ ...input, [c._id]: e.target.value })
                }
              />

              <button
                className="btn btn-success"
                onClick={() => save(c._id)}
              >
                Save
              </button>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}
