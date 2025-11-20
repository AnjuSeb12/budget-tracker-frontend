
import { useEffect, useState } from "react";
import api from "../api/axios";
import Navbar from "../components/Navbar";

export default function Dashboard() {
    const [categories, setCategories] = useState([]);
    const [budgets, setBudgets] = useState([]);
    const [expenses, setExpenses] = useState([]);

    const load = async () => {
        try {
            const catRes = await api.get("/api/categories");
            const budRes = await api.get("/api/budgets");
            const expRes = await api.get("/api/expenses");

            setCategories(catRes.data);
            console.log("first", catRes.data)
            setBudgets(budRes.data);
            setExpenses(expRes.data);
            console.log("Categories:", catRes.data);
            console.log("Budgets:", budRes.data);
            console.log("Expenses:", expRes.data);
        } catch (err) {
            console.error(err);
        }
    };

    useEffect(() => { load(); }, []);


    const visibleCategories = categories
        .map((cat) => {
            const budget = budgets.find((b) => b.categoryId === cat._id);
            const catExpenses = expenses.filter((e) => e.categoryId === cat._id);

            const spent = catExpenses.reduce((sum, e) => sum + e.amount, 0);

            return {
                ...cat,
                limit: budget ? budget.limit : 0,
                spent,
            };
        })
        .filter((item) => item.limit > 0 && item.spent > 0);

    return (
        <>
            <Navbar />
            <div className="container mt-4">
                <h3 className="mb-3">Dashboard</h3>

                {visibleCategories.length === 0 && (
                    <p>No data yet. Add budget and expense.</p>
                )}

                <div className="row">
                    {visibleCategories.map((c) => (
                        <div key={c._id} className="col-md-4 mb-3">
                            <div className="card p-3">
                                <strong className="text-capitalize">{c.name}</strong>
                                <p className="mt-1 mb-0">
                                    Spent: <b>{c.spent}</b> / {c.limit}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </>
    );
}
