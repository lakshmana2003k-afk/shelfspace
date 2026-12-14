import { useNavigate } from "react-router-dom";
import LoanForm from "../LoanForm/LoanForm";

function AddLoan() {
  const navigate = useNavigate();

  async function handleSubmit(formData) {
    const res = await fetch("/api/loans", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(formData),
    });
    if (!res.ok) {
      const data = await res.json();
      throw new Error(
        data.errors
          ? data.errors.join(", ")
          : data.error || "Failed to add loan"
      );
    }
    navigate("/loans", {
      state: { notice: `Loan to ${formData.borrowerName} added.` },
    });
  }

  return <LoanForm onSubmit={handleSubmit} submitLabel="Add loan" />;
}

export default AddLoan;
