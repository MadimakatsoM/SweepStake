import { useState } from "react";
import { ethers } from "ethers";

const WalletConnect = ({ setSigner, setAccount }) => {
  const [loading, setLoading] = useState(false);

  const connectWallet = async () => {
    try {
      if (!window.ethereum) {
        alert("MetaMask not detected!");
        return;
      }

      setLoading(true);
      const provider = new ethers.BrowserProvider(window.ethereum);
      await provider.send("eth_requestAccounts", []);
      const signer = await provider.getSigner();
      const address = await signer.getAddress();

      setSigner(signer);
      setAccount(address);
    } catch (err) {
      console.error(err);
      alert("Failed to connect wallet");
    } finally {
      setLoading(false);
    }
  };

  return (
    <button className="primary-btn" onClick={connectWallet} disabled={loading}>
      {loading ? "Connecting..." : "Connect Wallet"}
    </button>
  );
};

export default WalletConnect;
