import { createContext, useContext, useEffect, useState, useMemo } from "react";
import axios from "axios";

const WalletContext = createContext();

export function WalletProvider({ children }) {
  const [account, setAccount] = useState(null);
  const [balance, setBalance] = useState({
    total: "$0.00",
    pending: "$0.00",
    withdrawable: "$0.00",
  });

  const connectWallet = async () => {
    if (!window.ethereum) {
      alert("No crypto wallet detected");
      return null;
    }
    try {
      const accounts = await window.ethereum.request({ method: "eth_requestAccounts" });
      setAccount(accounts[0]);
      await fetchBalances(accounts[0]);
      return accounts[0];
    } catch (err) {
      console.error(err);
      return null;
    }
  };

  const fetchBalances = async (accountAddress) => {
    try {
      const res = await axios.get(`http://localhost:5001/api/wallet/${accountAddress}`);
      setBalance(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const disconnectWallet = () => {
    setAccount(null);
    setBalance({ total: "$0.00", pending: "$0.00", withdrawable: "$0.00" });
  };

  useEffect(() => {
    if (!window.ethereum) return;
    const handler = (accounts) => {
      if (accounts?.length) setAccount(accounts[0]);
      else disconnectWallet();
    };
    window.ethereum.on?.("accountsChanged", handler);
    return () => window.ethereum.removeListener?.("accountsChanged", handler);
  }, []);

  const value = useMemo(() => ({ account, balance, connectWallet, disconnectWallet }), [account, balance]);

  return <WalletContext.Provider value={value}>{children}</WalletContext.Provider>;
}

export function useWallet() {
  return useContext(WalletContext);
}
