import { cookieStorage, createStorage } from '@wagmi/core';
import { WagmiAdapter } from '@reown/appkit-adapter-wagmi';
import { opBNB } from '@reown/appkit/networks';
import { metaMask, walletConnect } from 'wagmi/connectors';

export const projectId = process.env.NEXT_PUBLIC_PROJECT_ID;

if (!projectId) throw new Error('Project ID is not defined');

export const networks = [opBNB];

export const wagmiAdapter = new WagmiAdapter({
    storage: createStorage({
        storage: cookieStorage,
    }),
    connectors: [metaMask(), walletConnect({ projectId })],
    ssr: true,
    projectId,
    networks,
});

export const config = wagmiAdapter.wagmiConfig;
