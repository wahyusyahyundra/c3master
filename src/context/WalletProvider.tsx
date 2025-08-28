'use client';

import { wagmiAdapter, projectId, networks } from '@/config/wagmi';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { createAppKit } from '@reown/appkit/react';
import { cookieToInitialState, WagmiProvider, type Config } from 'wagmi';

const queryClient = new QueryClient();

if (!projectId) throw new Error('Project ID is not defined');

const metadata = {
    name: 'C3',
    description: 'C3',
    url: '',
    icons: [''],
};

export const modal = createAppKit({
    adapters: [wagmiAdapter],
    projectId,
    //@ts-ignore
    networks: networks,
    defaultNetwork: networks[0],
    metadata: metadata,
});

function ContextProvider({
    children,
    cookies,
}: {
    children: React.ReactNode;
    cookies: string | null;
}) {
    const initialState = cookieToInitialState(wagmiAdapter.wagmiConfig as Config, cookies);

    return (
        <WagmiProvider config={wagmiAdapter.wagmiConfig as Config} initialState={initialState}>
            <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
        </WagmiProvider>
    );
}

export default ContextProvider;
