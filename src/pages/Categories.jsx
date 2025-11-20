import { useEffect, useState, useRef } from "react";
import api from "../api/axios";
import Navbar from "../components/Navbar";

export default function Categories() {
  const [categories, setCategories] = useState([]);
  const [name, setName] = useState("");
  const [editId, setEditId] = useState(null);
  const inputRef = useRef(null);

  const load = async () => {
    const res = await api.get("/api/categories");
    setCategories(res.data);
  };

  const add = async () => {
    if (!name.trim()) return;

    if (editId) {
      // update
      await api.put(`/api/categories/${editId}`, { name });
      setEditId(null);
    } else {
      // create
      await api.post("/api/categories", { name });
    }

    setName("");
    load();
    inputRef.current.focus();
  };

  const remove = async (id) => {
    await api.delete(`/api/categories/${id}`);
    load();
  };

  const edit = (item) => {
    setEditId(item._id);
    setName(item.name);
    inputRef.current.focus();
  };

  useEffect(() => {
    load();
  }, []);

  return (
    <>
      <Navbar />

      <div className="container mt-4" style={{ maxWidth: "600px" }}>
        <h3 className="mb-4 fw-bold">Manage Categories</h3>

        <div className="input-group mb-3">
          <input
            ref={inputRef}
            type="text"
            className="form-control"
            placeholder="Enter category name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
          <button className="btn btn-primary" onClick={add}>
            {editId ? "Update" : "Add"}
          </button>
        </div>

        <div
          className="category-list"
          style={{
            maxHeight: "350px",
            overflowY: "auto",
          }}
        >
          {categories.length === 0 && <p>No categories yet.</p>}

          {categories.map((c) => (
            <div
              key={c._id}
              className="card d-flex flex-row justify-content-between align-items-center p-3 mb-2 shadow-sm"
            >
              <span className="fw-semibold text-capitalize">{c.name}</span>

              <div className="d-flex gap-2">
                <button
                  className="btn btn-sm btn-warning"
                  onClick={() => edit(c)}
                >
                  Edit
                </button>

                <button
                  className="btn btn-sm btn-danger"
                  onClick={() => remove(c._id)}
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
