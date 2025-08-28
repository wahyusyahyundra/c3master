'use client';

import TreeItem from '@/components/ui/tree-item';

import useContract from '@/hooks/useContract';
import useUser from '@/hooks/useUser';
import { useEffect, useState } from 'react';

import { Address, zeroAddress } from 'viem';

export default function NetworkTree() {
    const { loadDirectMatrix, loadDifferentUser } = useContract();
    const { user } = useUser();

    const [directOwner, setDirectOwner] = useState<Address>();
    const [directs, setDirects] = useState<User[][]>([]);

    const loadAllMatrix = async (startFrom: Address) => {
        const diffUser = await loadDifferentUser(startFrom);
        const row2: any[] = await loadDirectMatrix(startFrom);
        const row3: any[] = await loadDirectMatrix(row2[0].owner);
        const row4: any[] = await loadDirectMatrix(row2[1].owner);
        setDirects([[diffUser], row2, [...row3, ...row4]]);
    };

    useEffect(() => {
        if (user.owner != zeroAddress || directOwner) loadAllMatrix(directOwner ?? user.owner);
    }, [user, directOwner]);

    return (
        <main className='flex items-center justify-center'>
            <div className='w-fit'>
                {directs.map((item, index) => (
                    <section
                        key={index}
                        className={`mt-12 w-full flex ${
                            index == 2
                                ? 'gap-x-24 max-lg:gap-x-3'
                                : index == 1
                                ? 'lg:pr-[calc(150px)] lg:pl-[calc(150px)] max-lg:pr-[calc(40px)] max-lg:pl-[calc(40px)] justify-between'
                                : 'justify-evenly'
                        }`}
                    >
                        {item.map((user, index) => (
                            <TreeItem
                                key={user.owner + index}
                                address={user.owner}
                                level={user.level}
                                setDirectOwner={setDirectOwner}
                            />
                        ))}
                    </section>
                ))}
            </div>
        </main>
    );
}
