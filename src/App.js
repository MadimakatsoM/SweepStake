import { useState } from "react";
import WalletConnect from "./components/WalletConnect";
import RewardPool from "./components/RewardPool";
import "./App.css";

function App() {
  const [signer, setSigner] = useState(null);
  const [account, setAccount] = useState("");

  return (
    <div className="app">
      <div className="container">
        <h1 className="title">🎰 ETH Sweepstake</h1>
        <p className="subtitle">Fair • On-chain • Chainlink VRF</p>

        {!account ? (
          <WalletConnect setSigner={setSigner} setAccount={setAccount} />
        ) : (
          <>
            <p className="wallet">
              Connected: {account.slice(0, 6)}…{account.slice(-4)}
            </p>
            <RewardPool signer={signer} />
          </>
        )}
      </div>
    </div>
  );
}

export default App;
