'use client';

import useContract from '@/hooks/useContract';
import { createContext, useEffect, useState } from 'react';

import { emptyUser } from '@/constants';
import { useAccount } from 'wagmi';

export const UserContext = createContext<{
    user: User;
    isLoaded: boolean;
    fetchUser: () => void;
}>({
    user: emptyUser,
    isLoaded: false,
    fetchUser: () => {},
});

export function UserProvider({ children }: { children: React.ReactNode }) {
    const { address } = useAccount();
    const { loadUserData } = useContract();

    const [isLoaded, setIsLoaded] = useState(false);
    const [user, setUser] = useState<User>(emptyUser);

    const fetchUser = async () => {
        const { user, isLoaded } = await loadUserData();
        setUser(user);
        setIsLoaded(isLoaded);
    };

    useEffect(() => {
        if (address) fetchUser();
    }, [address]);

    return (
        <UserContext.Provider value={{ user, isLoaded, fetchUser }}>
            {children}
        </UserContext.Provider>
    );
}
