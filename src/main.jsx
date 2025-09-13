import { StrictMode } from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext.jsx";
import { WalletProvider } from "./context/WalletContext.jsx";
import { LoanProvider } from "./context/LoanContext.jsx";
import { InvestmentProvider } from "./context/InvestmentContext.jsx";
import { TxProvider } from "./context/TransactionContext.jsx";
import App from "./App.jsx";
import "./index.css";

ReactDOM.createRoot(document.getElementById("root")).render(
  <StrictMode>
    <WalletProvider>
      <AuthProvider>
        <LoanProvider>
          <InvestmentProvider>
          <TxProvider>
            <BrowserRouter>
              <App />
            </BrowserRouter>
          </TxProvider>
          </InvestmentProvider>
        </LoanProvider>
      </AuthProvider>
    </WalletProvider>
  </StrictMode>
);
