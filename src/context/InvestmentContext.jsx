import { createContext, useContext, useState, useEffect, useMemo } from "react";
import axios from "axios";

const InvestmentContext = createContext();

export function InvestmentProvider({ children }) {
  const [investments, setInvestments] = useState([]);

  const fetchInvestments = async () => {
    try {
      const res = await axios.get("http://localhost:5001/api/investments");
      setInvestments(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchInvestments();
  }, []);

  const addInvestment = async (investment) => {
    try {
      const res = await axios.post("http://localhost:5001/api/investments", investment);
      setInvestments(prev => [...prev, res.data]);
      return res.data;
    } catch (err) {
      console.error(err);
      alert("Failed to add investment");
      return null;
    }
  };

  const value = useMemo(() => ({ investments, fetchInvestments, addInvestment }), [investments]);

  return <InvestmentContext.Provider value={value}>{children}</InvestmentContext.Provider>;
}

export function useInvestment() {
  return useContext(InvestmentContext);
}
