import { useEffect, useState } from "react";
import {
  useNavigate,
  Link,
  useSearchParams,
  useLocation,
} from "react-router-dom";
import { STATUS_OPTIONS } from "../../constants/loanOptions";
import "./LoansPage.css";
import LoanRow from "../LoanRow/LoanRow";
import StatusCard from "../StatusCard/StatusCard";

const EMPTY_MESSAGES = {
  active: "No loans are out right now.",
  overdue: "Nothing overdue. Everything's on schedule!",
  returned: "No returned loans yet.",
};

function LoansPage() {
  const [loans, setLoans] = useState([]);
  const [searchParams, setSearchParams] = useSearchParams();
  const rawStatus = searchParams.get("status") || "";
  const status = STATUS_OPTIONS.some((s) => s.value === rawStatus)
    ? rawStatus
    : "";
  const navigate = useNavigate();
  const [summary, setSummary] = useState(null);
  const [loaded, setLoaded] = useState(false);
  const [error, setError] = useState("");
  const location = useLocation();
  const [notice, setNotice] = useState("");

  async function fetchLoans() {
    const params = new URLSearchParams();
    if (status) params.set("status", status);
    const res = await fetch(`/api/loans?${params.toString()}`);
    if (res.status === 401) {
      navigate("/login");
      return;
    }
    const data = await res.json();
    setLoans(Array.isArray(data) ? data : []);
    setLoaded(true);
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

  useEffect(() => {
    document.title = "Lending · ShelfSpace";
  }, []);

  useEffect(() => {
    if (location.state?.notice) {
      setNotice(location.state.notice);
      navigate(location.pathname + location.search, {
        replace: true,
        state: null,
      });
    }
  }, []);

  useEffect(() => {
    if (!notice) return undefined;
    const timer = setTimeout(() => setNotice(""), 15000);
    return () => clearTimeout(timer);
  }, [notice]);

  async function handleDelete(id) {
    if (!window.confirm("Delete this loan?")) return;
    const res = await fetch(`/api/loans/${id}`, { method: "DELETE" });
    if (res.ok) {
      setLoans(loans.filter((l) => l._id !== id));
      fetchSummary();
    } else {
      const data = await res.json();
      setError(data.error);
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
      setError(data.error);
    }
  }
  const cards = [{ value: "", label: "All" }, ...STATUS_OPTIONS];

  return (
    <main className="loans-page">
      <h1>Lending</h1>
      <p className="loans-sub">
        Keep track of what you've lent out, who has it, and when it's due back.
      </p>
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
      {notice && (
        <div className="loans-notice" role="status">
          <p>{notice}</p>
          <button
            type="button"
            aria-label="Dismiss message"
            onClick={() => setNotice("")}
          >
            ×
          </button>
        </div>
      )}
      {error && (
        <div className="loans-error" role="status">
          <p>{error}</p>
          <button
            type="button"
            aria-label="Dismiss message"
            onClick={() => setError("")}
          >
            ×
          </button>
        </div>
      )}
      <div className="loans-list">
        {loans.map((loan) => (
          <LoanRow
            key={loan._id}
            loan={loan}
            onDelete={handleDelete}
            onReturn={handleReturn}
          />
        ))}
        {loaded && loans.length === 0 && (
          <p className="loans-empty">
            {status ? (
              EMPTY_MESSAGES[status]
            ) : (
              <>
                You haven&apos;t lent anything yet.{" "}
                <Link to="/add-loan">Record your first loan</Link>
              </>
            )}
          </p>
        )}
      </div>
    </main>
  );
}

export default LoansPage;
