import { levelPrices } from "@/constants";
import { Address, formatUnits, parseEther } from "viem";

export function convertDataToUser(data: any): User {
    return {
        owner: data[0],
        referrer: data[1],
        upline: data[2],

        registerTimestamp: data[3],
        royaltyCollectionTimestamp: data[4],

        level: Number(data[5]),
        donationLevel: data[6],
        donationsReceived: data[7],

        directTeam: data[8],
        totalMatrixTeam: data[9],

        totalDeposit: data[10],

        royaltyIncome: data[11],
        referralIncome: data[12],
        levelIncome: data[13],
        donationsIncome: data[14],
        autoUpgradeFunds: data[15],
        royaltyToClaim: data[16],
    };
}

export function amountToBNB(amount: bigint, prec?: number): string {
    return `${
        amount > 0n
            ? Number(formatUnits(amount, 18)).toFixed(prec ?? 5)
            : "0.000"
    } BNB`;
}

export function getTotalPrice(level: number): bigint {
    if (level == 12) return BigInt(0);

    const price = levelPrices[level];
    const value = price + (price * 10) / 100;
    return parseEther(value.toString());
}

export function royaltiesToCollect(royalties: bigint[]): string {
    let summ = 0n;
    royalties.map((value) => (summ += value));
    return amountToBNB(summ);
}

export function cutAddress(address: Address): string {
    return `${address.slice(0, 5)}...${address.slice(address.length - 5)}`;
}

export function cutWallet(address: Address, length?: number): string {
    return address.slice(0, length ?? 10).toUpperCase();
}

export function addressToId(address: Address): string {
    return address.slice(5, 12);
}

export function timestampToMonth(timestamp: bigint | number): string {
    const date = new Date(timestamp ? Number(timestamp) * 1000 : Date.now());
    return `${monthIndexToName(date.getMonth())} ${date.getFullYear()}`;
}

export function convertFileSize(bytes: number): string {
    const kb = bytes / 1024;
    if (kb < 1000) return `${kb.toFixed(2)} kB`;
    const mb = kb / 1024;
    return `${mb.toFixed(2)} MB`;
}

export function timeDifference(timestamp: bigint): string {
    const now = Math.floor(Date.now() / 1000);
    const diff = Number(timestamp) + 24 * 60 * 60 - now;

    if (diff <= 0) return "00:00:00";

    const hours = Math.floor(diff / 3600);
    const minutes = Math.floor((diff % 3600) / 60);
    const seconds = diff % 60;

    const format = (num: number) => (num < 10 ? `0${num}` : num);

    return `${format(hours)}:${format(minutes)}:${format(seconds)}`;
}

export function timePassed(timestamp: number): string {
    const secondsPassed = Math.floor((Date.now() - timestamp * 1000) / 1000);
    const hoursPassed = Math.floor(secondsPassed / 60 / 60);
    if (hoursPassed < 1) return `< 1 hour ago`;
    if (hoursPassed < 2) return `1 hour ago`;
    if (hoursPassed < 24) return `${hoursPassed} hours ago`;
    const daysPassed = Math.floor(hoursPassed / 24);
    return `${daysPassed} days ago`;
}

function monthIndexToName(month: number): string {
    switch (month) {
        case 1:
            return "Feb";
        case 2:
            return "Mar";
        case 3:
            return "Apr";
        case 4:
            return "May";
        case 5:
            return "Jun";
        case 6:
            return "Jul";
        case 7:
            return "Aug";
        case 8:
            return "Sep";
        case 9:
            return "Oct";
        case 10:
            return "Nov";
        case 11:
            return "Dec";
        default:
            return "Jan";
    }
}

export function getTotalIncome(user: User): bigint {
    return (
        user.donationsIncome +
        user.levelIncome +
        user.referralIncome +
        user.royaltyIncome
    );
}
