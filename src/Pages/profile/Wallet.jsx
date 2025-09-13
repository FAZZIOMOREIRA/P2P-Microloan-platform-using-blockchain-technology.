import { useState } from "react";
import { useWallet } from "../../context/WalletContext.jsx";
import axios from "axios";

export default function Wallet() {
  const { account, setAccount } = useWallet();
  const [depositAmount, setDepositAmount] = useState("");

  const connectWallet = async () => {
    if (!window.ethereum) return alert("Install MetaMask!");
    try {
      const accounts = await window.ethereum.request({ method: "eth_requestAccounts" });
      setAccount(accounts[0]);
    } catch (err) {
      console.error(err);
    }
  };

  const makeDeposit = async () => {
    if (!depositAmount || Number(depositAmount) <= 0) return alert("Enter valid amount");
    try {
      await axios.post("http://localhost:5001/api/wallet/deposit", {
        account,
        amount: Number(depositAmount),
      });
      alert("Deposit successful!");
      setDepositAmount("");
    } catch (err) {
      console.error(err);
      alert("Deposit failed");
    }
  };

  return (
    <div className="card dashboard">
      <h2>💼 Wallet</h2>
      <p>Connected account: {account || "Not connected"}</p>
      <button className="btn" onClick={connectWallet}>Connect Wallet</button>

      <input
        className="input"
        type="number"
        placeholder="Amount in USD"
        value={depositAmount}
        onChange={(e) => setDepositAmount(e.target.value)}
        style={{ marginTop: 12 }}
      />
      <button className="btn" onClick={makeDeposit} style={{ marginTop: 12 }}>Deposit</button>
    </div>
  );
}
