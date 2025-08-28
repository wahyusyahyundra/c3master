import { zeroAddress } from "viem";

import PlatformABI from "./Platform.json";
import FundsABI from "./FundsABI.json";
import PoolABI from "./PoolABI.json";

export const levelPrices = [
    0.006, 0.0054, 0.0078, 0.022, 0.05, 0.1, 0.15, 0.3, 0.8, 1.5, 3, 5,
];
export const levelNames = [
    "NEW COMER",
    "PARTICIPANT",
    "MEMBER",
    "ASSOCIATE",
    "VISIONARY",
    "DISRUPTOR",
    "NEXUS",
    "GAME-CHANGER",
    "VANGUARD",
    "ZENITH",
    "INFINITY",
    "MONARCH",
];
export const donatePrice = 0.0081;
export const maxLayers = 24;

export const addresses = {
    admin: "0x2cdB362FbbD617712368797BB35d0e0e910A45F5" as any,
    platform: "0x2383bB58E1644E216CDB9B8B9bb45917786A080C" as any,
    funds: "0x18d5fdC32342C1b41b4D03F811c24D2c4c9bAE95" as any,
    pool: "0xd99c7F6C65857AC913a8f880A4cb84032AB2FC5b" as any,
};

export const abi = {
    platform: PlatformABI,
    funds: FundsABI,
    pool: PoolABI,
};

export const emptyUser: User = {
    owner: zeroAddress,
    referrer: zeroAddress,
    upline: zeroAddress,

    registerTimestamp: 0n,
    royaltyCollectionTimestamp: 0n,

    level: 0,
    donationLevel: 0,
    donationsReceived: 0n,

    directTeam: 0n,
    totalMatrixTeam: 0n,

    totalDeposit: 0n,

    royaltyIncome: 0n,
    referralIncome: 0n,
    levelIncome: 0n,
    donationsIncome: 0n,
    autoUpgradeFunds: 0n,
    royaltyToClaim: 0n,
};

export const categories = [
    "Cryptocurrency & Blockchain Technology",
    "Digital Marketing and Personal Branding",
    "Bockchain Based Business and Innovation",
    "Artificial Intelligence (AI) and Future Technologies",
    "General Category and Self Development",
    "NFT, Web 3 & Metaverse",
];
