import { UserContext } from '@/context/UserProvider';

import { useCallback, useContext, useEffect } from 'react';
import useContract from './useContract';
import { useAccount } from 'wagmi';

import AppDatabase from '@/service/firebaseDb';

import { addressToId } from '@/utils';
import { zeroAddress } from 'viem';

export default function useUser(referrer?: string | null) {
    const { address } = useAccount();
    const { register } = useContract();
    const { user, isLoaded, fetchUser } = useContext(UserContext);

    const handleRegistration = useCallback(
        async (isMigration: boolean) => {
            if (!address) return;
            try {
                await register(isMigration, referrer as any);
                const firebase = new AppDatabase();

                if (referrer) await firebase.addActivity(referrer as any, 0, addressToId(address));
                fetchUser();
            } catch (error: any) {
                console.log(error.message);
            }
        },
        [address]
    );

    useEffect(() => {
        if (isLoaded && user.registerTimestamp == 0n) handleRegistration(user.owner != zeroAddress);
    }, [user, isLoaded]);

    return { user, fetchUser };
}
