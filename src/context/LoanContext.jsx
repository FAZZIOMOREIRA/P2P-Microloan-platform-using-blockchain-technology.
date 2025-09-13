import { createContext, useContext, useState, useEffect, useMemo } from "react";
import axios from "axios";

const LoanContext = createContext();

export function LoanProvider({ children }) {
  const [loans, setLoans] = useState([]);

  // Fetch all loans
  const fetchLoans = async () => {
    try {
      const res = await axios.get("http://localhost:5001/api/loans");
      setLoans(res.data);
    } catch (err) {
      console.error(err);
      alert("Failed to fetch loans");
    }
  };

  useEffect(() => {
    fetchLoans();
  }, []);

  // Create a new loan
  const createLoan = async (loanData) => {
    try {
      const res = await axios.post("http://localhost:5001/api/loans", loanData);
      setLoans((prev) => [res.data, ...prev]);
      return res.data;
    } catch (err) {
      console.error(err);
      alert("Failed to create loan");
      return null;
    }
  };

  // Update loan status
  const updateStatus = async (loanId, status) => {
    try {
      const res = await axios.patch(`http://localhost:5001/api/loans/${loanId}`, { status });
      setLoans((prev) =>
        prev.map((l) => (String(l._id) === String(loanId) ? { ...l, status } : l))
      );
      return res.data;
    } catch (err) {
      console.error(err);
      alert("Failed to update loan status");
      return null;
    }
  };

  // Fetch single loan by ID from backend
  const fetchLoanById = async (loanId) => {
    try {
      const res = await axios.get(`http://localhost:5001/api/loans/${loanId}`);
      // Merge or replace in state
      setLoans((prev) => {
        const exists = prev.find((l) => String(l._id) === String(loanId));
        if (exists) {
          return prev.map((l) => (String(l._id) === String(loanId) ? res.data : l));
        }
        return [...prev, res.data];
      });
      return res.data;
    } catch (err) {
      console.error(err);
      alert("Failed to fetch loan details");
      return null;
    }
  };

  // Get loan from local state (no API call)
  const getLoanById = (id) => loans.find((l) => String(l._id) === String(id));

  const value = useMemo(
    () => ({ loans, fetchLoans, createLoan, updateStatus, fetchLoanById, getLoanById }),
    [loans]
  );

  return <LoanContext.Provider value={value}>{children}</LoanContext.Provider>;
}

export function useLoan() {
  return useContext(LoanContext);
}
