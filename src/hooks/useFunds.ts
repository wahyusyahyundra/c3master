import { useEffect, useState } from 'react';

import { readContract, writeContract, waitForTransactionReceipt } from 'wagmi/actions';

import { formatEther, JsonRpcProvider } from 'ethers';
import { addresses, abi } from '@/constants';

import { config } from '@/config/wagmi';

export enum Action {
    Add,
    Update,
    Remove,
}

const useFunds = () => {
    const [totalBalance, setTotalBalance] = useState('0');
    const [receivers, setReceivers] = useState<Receiver[]>([]);
    const [totalPercentage, setTotalPercentage] = useState(0);

    useEffect(() => {
        let summ = 0;
        receivers.map(({ percent }) => (summ += percent));
        setTotalPercentage(summ);
    }, [receivers]);

    useEffect(() => {
        fetchBalance();
        fetchReceivers();
    }, []);

    const fetchBalance = async () => {
        const provider = new JsonRpcProvider(process.env.NEXT_PUBLIC_RPC);
        const balance = await provider.getBalance(addresses.funds);
        setTotalBalance(formatEther(balance.toString()));
    };

    const fetchReceivers = async () => {
        const data = await readContract(config, {
            abi: abi.funds,
            address: addresses.funds,
            functionName: 'getAllReceivers',
        });
        setReceivers(data as any);
    };

    const updateReceiver = async (action: Action, receiver: string, percentage?: number) => {
        let functionName = '';
        let args: any[] = [];

        switch (action) {
            case Action.Add:
                functionName = 'addReceiver';
                args = [receiver, percentage];
                break;
            case Action.Update:
                functionName = 'updateReceiverPercentage';
                args = [receiver, percentage];
                break;
            case Action.Remove:
                functionName = 'removeReceiver';
                args = [receiver];
                break;
        }

        const hash = await writeContract(config, {
            abi: abi.funds,
            address: addresses.funds,
            functionName,
            args,
        });
        await waitForTransactionReceipt(config, { hash });

        await fetchReceivers();
    };

    const distribute = async () => {
        const hash = await writeContract(config, {
            abi: abi.funds,
            address: addresses.funds,
            functionName: 'distribute',
        });
        await waitForTransactionReceipt(config, { hash });
        await fetchBalance();
    };

    return {
        totalBalance,
        receivers,
        totalPercentage,
        updateReceiver,
        distribute,
    };
};

export default useFunds;
