'use client';

import Image from 'next/image';

import useContract from '@/hooks/useContract';
import useUser from '@/hooks/useUser';
import { useEffect, useState } from 'react';

import { levelNames, maxLayers } from '@/constants';

import { addressToId, timestampToMonth } from '@/utils';

export default function NetworkData() {
    const { user } = useUser();
    const { getMatrixUsers } = useContract();

    const [totalUsers, setTotalUsers] = useState(0);
    const [users, setUsers] = useState<User[][]>(Array(maxLayers).fill([]));

    const [page, setPage] = useState(1);
    const [searchAddress, setSearchAddress] = useState('');
    const [layer, setLayer] = useState(1);

    useEffect(() => {
        if (!user.registerTimestamp) return;

        const fetchData = async () => {
            const allUsers: User[][] = [];
            let summ = 0;
            for (let i = 0; i < maxLayers; i++) {
                const data = await getMatrixUsers(user.owner, i);
                await new Promise((resolve) => setTimeout(resolve, 500));
                if (!data.length) break;
                summ += data.length;
                allUsers.push(data);
            }
            setTotalUsers(summ);
            if (allUsers.length < 24)
                setUsers([...allUsers, ...Array(24 - allUsers.length).fill([])]);
        };

        fetchData();
    }, [user]);

    return (
        <main className='flex flex-col gap-y-8'>
            <section className='flex max-lg:flex-col gap-4'>
                <div className='gradient-many'>
                    <h5 className='text-14px'>Member Level</h5>
                    <h1 className='text-3xl'>{levelNames[user.level - 1]}</h1>
                </div>
                <div className='gradient-many'>
                    <h5 className='text-14px'>Total Referral</h5>
                    <h1 className='text-3xl'>{user.directTeam}</h1>
                </div>
                <div className='gradient-many'>
                    <h5 className='text-14px'>Community Size</h5>
                    <h1 className='text-3xl'>{totalUsers}</h1>
                </div>
            </section>
            <section className='flex flex-col gap-y-5'>
                <div className='flex max-lg:flex-col max-lg:gap-y-4 lg:items-center justify-between'>
                    <h3 className='text-xl font-bold'>Community Info</h3>
                    <div className='search-bar'>
                        <Image src={'/images/svg/search.svg'} alt='search' width={16} height={16} />
                        <input
                            onChange={(event) => setSearchAddress(event.target.value)}
                            type='text'
                            placeholder='Search by address'
                        />
                    </div>
                </div>
                <div className='w-full pb-3 flex gap-x-2 overflow-x-scroll data-scroller'>
                    {Array(maxLayers)
                        .fill(0)
                        .map((_, index) => (
                            <button
                                className={layer == index + 1 ? 'yellow-button' : 'layer-button'}
                                key={index}
                                onClick={() => setLayer(index + 1)}
                            >
                                {index + 1}
                            </button>
                        ))}
                </div>
                <div className='w-full max-lg:overflow-x-scroll data-scroller overflow-scrollable max-lg:pb-6'>
                    <div className='w-full'>
                        <table className='w-full text-14px bg-btn-dashboard [&_th,&_td]:p-3.5 rounded-lg border border-stroke-grey border-tools-table-outline'>
                            <thead>
                                <tr className='font-bold'>
                                    <th>No</th>
                                    <th>User ID</th>
                                    <th>Referral ID</th>
                                    <th>Activation Date</th>
                                    <th>Rank</th>
                                    <th>Direct Referral</th>
                                </tr>
                            </thead>
                            <tbody className='text-center'>
                                {users[layer - 1]
                                    .filter(({ owner }) => owner.includes(searchAddress))
                                    .slice((page - 1) * 10, (page - 1) * 10 + 10)
                                    .map((data, index) => (
                                        <tr key={index} className='border-t border-stroke-grey'>
                                            <td>{(page - 1) * 10 + index + 1}</td>
                                            <td>{addressToId(data.owner)}</td>
                                            <td>{addressToId(data.referrer)}</td>
                                            <td>{timestampToMonth(data.registerTimestamp)}</td>
                                            <td>{levelNames[data.level - 1]}</td>
                                            <td>{data.directTeam}</td>
                                        </tr>
                                    ))}
                            </tbody>
                        </table>
                    </div>
                </div>
                <div className='flex gap-x-2'>
                    <button className='ml-auto yellow-button' onClick={() => setPage(page - 1)}>
                        {' '}
                        <Image
                            className='rotate-180'
                            src={'/images/svg/arrow-next.svg'}
                            alt='arrow-next'
                            width={10}
                            height={10}
                        />
                        Previous
                    </button>
                    <button className='yellow-button' onClick={() => setPage(page + 1)}>
                        Next{' '}
                        <Image
                            src={'/images/svg/arrow-next.svg'}
                            alt='arrow-next'
                            width={10}
                            height={10}
                        />
                    </button>
                </div>
            </section>
        </main>
    );
}
