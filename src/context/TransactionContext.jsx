import { createContext, useContext, useState, useEffect, useMemo } from "react";
import axios from "axios";

const TxContext = createContext();

export function TxProvider({ children }) {
  const [txs, setTxs] = useState([]);

  const fetchTxs = async () => {
    try {
      const res = await axios.get("http://localhost:5001/api/transactions");
      setTxs(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchTxs();
  }, []);

  const addTx = async (txData) => {
    try {
      const res = await axios.post("http://localhost:5001/api/transactions", txData);
      setTxs(prev => [res.data, ...prev]);
      return res.data;
    } catch (err) {
      console.error(err);
      alert("Failed to add transaction");
      return null;
    }
  };

  const value = useMemo(() => ({ txs, fetchTxs, addTx }), [txs]);

  return <TxContext.Provider value={value}>{children}</TxContext.Provider>;
}

export function useTx() {
  return useContext(TxContext);
}
