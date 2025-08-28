import { Contract, JsonRpcProvider } from 'ethers';

import { addresses, abi } from '@/constants/index';

import { formatEther } from 'viem';

export async function convertBNBtoUSD(amount: number): Promise<number> {
    const provider = new JsonRpcProvider(process.env.NEXT_PUBLIC_RPC);
    const contract = new Contract(addresses.pool, abi.pool, provider);

    const [_reserve0, _reserve1] = await contract.getReserves();

    const bnb = formatEther(_reserve0);
    const usdc = formatEther(_reserve1);

    const price = Number(bnb) / Number(usdc);

    return amount * price;
}
