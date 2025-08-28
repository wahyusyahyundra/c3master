import { Address } from "viem";

export {};

declare global {
    interface User {
        owner: Address;
        referrer: Address;
        upline: Address;

        registerTimestamp: bigint;
        royaltyCollectionTimestamp: bigint;

        level: number;
        donationLevel: number;
        donationsReceived: bigint;

        directTeam: bigint;
        totalMatrixTeam: bigint;

        totalDeposit: bigint;

        royaltyIncome: bigint;
        referralIncome: bigint;
        levelIncome: bigint;
        donationsIncome: bigint;
        autoUpgradeFunds: bigint;
        royaltyToClaim: bigint;
    }

    interface LevelUpgrade {
        newLevel: number;
        timestamp: number;
    }

    interface NewReferral {
        referralId: string;
        timestamp: number;
    }

    type Activity = LevelUpgrade | NewReferral;

    interface EBook {
        image: string;
        title: string;
        searchName: string;
        description: string;
        size: number;
        file: string;
        category: string;
        timestamp: number;
    }

    interface Receiver {
        receiver: string;
        percent: number;
    }
}
