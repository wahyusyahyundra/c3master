import {
    readContract,
    waitForTransactionReceipt,
    writeContract,
} from "wagmi/actions";

import { useAccount } from "wagmi";

import { config } from "@/config/wagmi";

import {
    addresses,
    abi,
    levelPrices,
    donatePrice,
    emptyUser,
} from "@/constants/index";
import { Address, decodeEventLog, parseEther, zeroAddress } from "viem";
import { opBNB } from "viem/chains";

import { convertDataToUser } from "@/utils";

const limit = 1754555447810 + 23 * 60 * 60 * 1000;

export default function useContract() {
    const { address } = useAccount();

    const executeTx = async (
        functionName: string,
        args: any[],
        value?: bigint
    ): Promise<
        {
            eventName: string;
            args: {};
        }[]
    > => {
        if (!address) return [];
        const hash = await writeContract(config, {
            abi: abi.platform,
            address: addresses.platform,
            functionName,
            args,
            chain: opBNB,
            value,
        });
        const result = await waitForTransactionReceipt(config, { hash });
        if (result.status == "reverted")
            throw new Error("Error occured during executing");
        await new Promise((resolve) => setTimeout(resolve, 2_000));
        return result.logs.map((log: any) => decodeEventLog({ ...log, abi }));
    };

    const loadTotalUsers = async (): Promise<number> => {
        const data = await readContract(config, {
            abi: abi.platform,
            address: addresses.platform,
            functionName: "totalUsers",
        });
        return Number(data);
    };

    const loadDifferentUser = async (address: Address): Promise<User> => {
        const data: any = await readContract(config, {
            abi: abi.platform,
            address: addresses.platform,
            functionName: "userInfo",
            args: [address],
        });
        return convertDataToUser(data);
    };

    const loadUserData = async (): Promise<{
        user: User;
        isLoaded: boolean;
    }> => {
        if (!address) return { user: emptyUser, isLoaded: false };
        const data: any = await readContract(config, {
            abi: abi.platform,
            address: addresses.platform,
            functionName: "userInfo",
            args: [address],
        });
        const user = convertDataToUser(data);
        return { user, isLoaded: true };
    };

    const loadRoyalties = async (): Promise<
        { amount: bigint; people: number }[]
    > => {
        const data = await readContract(config, {
            abi: abi.platform,
            address: addresses.platform,
            functionName: "getRoyaltyPools",
        });

        const result = [];
        for (let i = 0; i < 5; i++) {
            //@ts-ignore
            result.push({ amount: data[i], people: Number(data[i + 5]) });
        }
        return result;
    };

    const getMatrixUsers = async (
        user: Address,
        layer: number
    ): Promise<User[]> => {
        const data = await readContract(config, {
            abi: abi.platform,
            address: addresses.platform,
            functionName: "getMatrixUsers",
            args: [user, layer],
        });
        return data as User[];
    };

    const loadDirectMatrix = async (user: Address): Promise<User[]> => {
        const data = await readContract(config, {
            abi: abi.platform,
            address: addresses.platform,
            functionName: "getMatrixDirectUsers",
            args: [user],
        });
        return data as User[];
    };

    const register = async (isMigration: boolean, referrer?: Address) => {
        const price = parseEther(levelPrices[0].toString());
        await executeTx(
            "register",
            [referrer ?? zeroAddress],
            isMigration
                ? undefined
                : Date.now() > limit
                ? price + price / 10n
                : undefined
        );
    };

    const upgrade = async (userLevel: number, levels: number) => {
        let valueToSend = 0n;
        for (let i = userLevel; i < userLevel + levels; i++) {
            const price = parseEther(levelPrices[i].toString());
            valueToSend = valueToSend + price + (price * 10n) / 100n;
        }
        await executeTx(
            "upgrade",
            [levels],
            Date.now() > limit ? valueToSend : 0n
        );
    };

    const autoUpgrade = async () => {
        await executeTx("autoUpgrade", []);
    };

    const donate = async () => {
        await executeTx("donate", [], parseEther(donatePrice.toString()));
    };

    const collectRoyalties = async () => {
        await executeTx("collectRoyalty", []);
    };

    return {
        loadUserData,
        register,
        upgrade,
        autoUpgrade,
        donate,
        collectRoyalties,
        loadTotalUsers,
        loadRoyalties,
        loadDirectMatrix,
        loadDifferentUser,
        getMatrixUsers,
    };
}
