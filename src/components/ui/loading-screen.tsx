'use client';

import { UserContext } from '@/context/UserProvider';
import { useContext } from 'react';

export default function LoadingScreen() {
    const { user } = useContext(UserContext);

    return (
        <>
            {user.registerTimestamp <= 0n && (
                <div className='z-50 fixed w-dvw h-dvh flex items-center justify-center gap-3 bg-btn-dashboard opacity-80'>
                    <div className='w-10 h-10 border-5 border-t-transparent border-primary rounded-full animate-spin'></div>
                </div>
            )}
        </>
    );
}
