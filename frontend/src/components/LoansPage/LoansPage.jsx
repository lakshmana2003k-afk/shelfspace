import { useEffect, useState } from "react";
import { useNavigate, Link, useSearchParams } from "react-router-dom";
import { STATUS_OPTIONS } from "../../constants/loanOptions";
import "./LoansPage.css";
import LoanRow from "../LoanRow/LoanRow";
import StatusCard from "../StatusCard/StatusCard";

function LoansPage() {
  const [loans, setLoans] = useState([]);
  const [searchParams, setSearchParams] = useSearchParams();
  const rawStatus = searchParams.get("status") || "";
  const status = STATUS_OPTIONS.some((s) => s.value === rawStatus)
    ? rawStatus
    : "";
  const navigate = useNavigate();
  const [summary, setSummary] = useState(null);

  async function fetchLoans() {
    const params = new URLSearchParams();
    if (status) params.set("status", status);
    const res = await fetch(`/api/loans?${params.toString()}`);
    if (res.status === 401) {
      navigate("/login");
      return;
    }
    const data = await res.json();
    setLoans(data);
  }

  async function fetchSummary() {
    const res = await fetch("/api/loans/summary");
    if (!res.ok) return;
    setSummary(await res.json());
  }

  useEffect(() => {
    fetchLoans();
  }, [status]);

  useEffect(() => {
    fetchSummary();
  }, []);

  async function handleDelete(id) {
    if (!window.confirm("Delete this loan?")) return;
    const res = await fetch(`/api/loans/${id}`, { method: "DELETE" });
    if (res.ok) {
      setLoans(loans.filter((l) => l._id !== id));
      fetchSummary();
    } else {
      const data = await res.json();
      alert(data.error);
    }
  }

  async function handleReturn(id) {
    if (!window.confirm("Mark this loan as returned?")) return;
    const res = await fetch(`/api/loans/${id}`, { method: "PATCH" });
    if (res.ok) {
      fetchLoans();
      fetchSummary();
    } else {
      const data = await res.json();
      alert(data.error);
    }
  }

  const cards = [{ value: "", label: "All" }, ...STATUS_OPTIONS];

  return (
    <main className="loans-page">
      <div className="loans-controls">
        <div className="status-cards">
          {cards.map((c) => (
            <StatusCard
              key={c.value || "all"}
              label={c.label}
              count={summary ? summary[c.value || "all"] : "–"}
              selected={status === c.value}
              onSelect={() =>
                setSearchParams(c.value ? { status: c.value } : {})
              }
            />
          ))}
        </div>
        <Link to="/add-loan" className="loan-add-button">
          + Add Loan
        </Link>
      </div>

      <div className="loans-list">
        {loans.map((loan) => (
          <LoanRow
            key={loan._id}
            loan={loan}
            onDelete={handleDelete}
            onReturn={handleReturn}
          />
        ))}
        {loans.length === 0 && <p className="loans-empty">No loans found.</p>}
      </div>
    </main>
  );
}
export default LoansPage;
