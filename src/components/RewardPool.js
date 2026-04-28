import React, { useEffect, useState, useCallback, useMemo } from "react";
import { ethers } from "ethers";
import { CONTRACT_ADDRESS, ABI } from "../constants";
import "./RewardPool.css";

const truncateAddress = (address) =>
  address ? `${address.slice(0, 6)}…${address.slice(-4)}` : "";

const ERROR_MESSAGES = {
  EthSweepstake__NotEnoughEthEntered: "Not enough ETH — entry fee is 0.0001 ETH.",
  EthSweepstake__CalculatingWinner: "A winner is being selected. Please wait for the next round.",
  EthSweepstake__RoundNotExpired: "The round has not expired yet.",
  EthSweepstake__NoParticipants: "No participants in this round.",
  EthSweepstake__TransferFailed: "Prize transfer failed.",
};

function decodeContractError(err) {
  const name = err.revert?.name || err.error?.revert?.name || err.reason;
  if (name && ERROR_MESSAGES[name]) return ERROR_MESSAGES[name];
  const msg = err.message || "";
  for (const key of Object.keys(ERROR_MESSAGES)) {
    if (msg.includes(key)) return ERROR_MESSAGES[key];
  }
  return err.shortMessage || err.message || "Transaction failed. Check the console for details.";
}

const RewardPool = ({ signer }) => {
  const [participants, setParticipants] = useState([]);
  const [poolBalance, setPoolBalance] = useState("0");
  const [timeRemaining, setTimeRemaining] = useState(0);
  const [roundEnded, setRoundEnded] = useState(false);
  const [signerAddress, setSignerAddress] = useState("");
  const [entering, setEntering] = useState(false);
  const [error, setError] = useState("");

  const contract = useMemo(() => {
    if (!signer) return null;
    return new ethers.Contract(CONTRACT_ADDRESS, ABI, signer);
  }, [signer]);

  useEffect(() => {
    if (!signer) { setSignerAddress(""); return; }
    signer.getAddress().then(setSignerAddress).catch(() => setSignerAddress(""));
  }, [signer]);

  const fetchGameData = useCallback(async () => {
    if (!contract) return;
    try {
      const [participantsList, pool, remainingTime, isCalculating] =
        await Promise.all([
          contract.getParticipants(),
          contract.getPoolBalance(),
          contract.getTimeRemaining(),
          contract.isCalculatingWinner(),
        ]);
      setParticipants(participantsList);
      setPoolBalance(ethers.formatEther(pool));
      setTimeRemaining(Number(remainingTime));
      setRoundEnded(isCalculating);
    } catch (err) {
      console.error("Error fetching game data:", err);
    }
  }, [contract]);

  useEffect(() => {
    if (!contract) return;
    fetchGameData();
    const interval = setInterval(fetchGameData, 5000);
    return () => clearInterval(interval);
  }, [fetchGameData, contract]);

  const enterSweepstake = async () => {
    if (!contract) { alert("Connect wallet first."); return; }
    setError("");
    setEntering(true);
    try {
      await contract.enterSweepstake.staticCall({ value: ethers.parseEther("0.0001") });
      const tx = await contract.enterSweepstake({ value: ethers.parseEther("0.0001") });
      await tx.wait();
      alert("Successfully entered the sweepstake.");
      fetchGameData();
    } catch (err) {
      console.error("Transaction failed:", err);
      setError(decodeContractError(err));
    } finally {
      setEntering(false);
    }
  };

  return (
    <div className="card">
      <h2>ETH Sweepstake</h2>
      <p>Decentralised · Verifiable · On-chain</p>
      <p className="connected">
        {signerAddress ? truncateAddress(signerAddress) : "Not connected"}
      </p>
      <div className="stats">
        <p><span>Pool Balance</span> <span>{poolBalance} ETH</span></p>
        <p><span>Participants</span> <span>{participants.length}</span></p>
        <p><span>Time Remaining</span> <span>{timeRemaining}s</span></p>
        <p><span>Entry Fee</span> <span>0.0001 ETH</span></p>
      </div>
      {error && <p className="error-msg">{error}</p>}
      {roundEnded ? (
        <p className="round-ended">Round closed — selecting winner</p>
      ) : (
        <button className="primary-btn" onClick={enterSweepstake} disabled={entering || !signer}>
          {entering ? "Processing..." : "Enter Sweepstake"}
        </button>
      )}
    </div>
  );
};

export default RewardPool;
