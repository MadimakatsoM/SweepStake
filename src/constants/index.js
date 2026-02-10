// src/constants/index.js
export const CONTRACT_ADDRESS = "0x983E00715599f3b2861298988F1B0336777463e6"; // your deployed Sepolia address

export const ABI = [
  {
    "inputs": [
      { "internalType": "address", "name": "vrfCoordinatorV2_5", "type": "address" },
      { "internalType": "bytes32", "name": "gasLane", "type": "bytes32" },
      { "internalType": "uint256", "name": "subscriptionId", "type": "uint256" },
      { "internalType": "uint32", "name": "callbackGasLimit", "type": "uint32" }
    ],
    "stateMutability": "nonpayable",
    "type": "constructor"
  },
  { "inputs": [], "name": "ENTRANCE_FEE", "outputs": [{ "internalType": "uint256", "name": "", "type": "uint256" }], "stateMutability": "view", "type": "function" },
  { "inputs": [], "name": "getParticipants", "outputs": [{ "internalType": "address payable[]", "name": "", "type": "address[]" }], "stateMutability": "view", "type": "function" },
  { "inputs": [], "name": "getPoolBalance", "outputs": [{ "internalType": "uint256", "name": "", "type": "uint256" }], "stateMutability": "view", "type": "function" },
  { "inputs": [], "name": "getTimeRemaining", "outputs": [{ "internalType": "uint256", "name": "", "type": "uint256" }], "stateMutability": "view", "type": "function" },
  { "inputs": [], "name": "isCalculatingWinner", "outputs": [{ "internalType": "bool", "name": "", "type": "bool" }], "stateMutability": "view", "type": "function" },
  { "inputs": [], "name": "enterSweepstake", "outputs": [], "stateMutability": "payable", "type": "function" },
];
