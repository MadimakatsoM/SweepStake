import React, { useEffect, useState, useCallback, useMemo } from "react";
import { ethers } from "ethers";
import { CONTRACT_ADDRESS, ABI } from "../constants";
import "./RewardPool.css";

const truncateAddress = (address) =>
  address ? `${address.slice(0, 6)}…${address.slice(-4)}` : "";

const RewardPool = ({ signer }) => {
  const [participants, setParticipants] = useState([]);
  const [poolBalance, setPoolBalance] = useState("0");
  const [timeRemaining, setTimeRemaining] = useState(0);
  const [roundEnded, setRoundEnded] = useState(false);

  // Initialize contract with useMemo to prevent recreation every render
  const contract = useMemo(() => {
    if (!signer) return null;
    return new ethers.Contract(CONTRACT_ADDRESS, ABI, signer);
  }, [signer]);

  const fetchGameData = useCallback(async () => {
    if (!contract) return;

    try {
      const participantsList = await contract.getParticipants();
      const pool = await contract.getPoolBalance();
      const remainingTime = await contract.getTimeRemaining();
      const isRoundEnded = await contract.isCalculatingWinner();

      setParticipants(participantsList);
      setPoolBalance(ethers.formatEther(pool));
      setTimeRemaining(Number(remainingTime));
      setRoundEnded(isRoundEnded);
    } catch (err) {
      console.error("Error fetching game data:", err);
    }
  }, [contract]);

  useEffect(() => {
    fetchGameData();

    // Update every second
    const interval = setInterval(() => {
      fetchGameData();
    }, 1000);

    return () => clearInterval(interval);
  }, [fetchGameData]);

  const enterSweepstake = async () => {
    if (!contract) {
      alert("Connect wallet first!");
      return;
    }

    try {
      const tx = await contract.enterSweepstake({
        value: ethers.parseEther("0.0001"),
      });
      await tx.wait();
      alert("Successfully entered sweepstake 🎉");
      fetchGameData();
    } catch (err) {
      console.error("Transaction failed:", err);
      alert("Transaction failed. Check console.");
    }
  };

  return (
    <div className="card">
      <h2>🎰 ETH Sweepstake</h2>
      <p>Fair • On-chain • Chainlink VRF</p>

      <p className="connected">
        Connected: {signer ? truncateAddress(signer._address) : "Not connected"}
      </p>

      <p>💰 Pool: {poolBalance} ETH</p>
      <p>🧑‍🤝‍🧑 Participants: {participants.length}</p>
      <p>⏱️ Time left: {timeRemaining}s</p>
      <p>🎟️ Entry Fee: 0.0001 ETH</p>

      {roundEnded ? (
        <p className="round-ended">⛔ Round Ended</p>
      ) : (
        <button className="primary-btn" onClick={enterSweepstake}>
          Enter Sweepstake
        </button>
      )}
    </div>
  );
};

export default RewardPool;
