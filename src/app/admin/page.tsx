'use client';

import { useAccount } from 'wagmi';
import useFunds, { Action } from '@/hooks/useFunds';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';

import { addresses } from '@/constants';

export default function AdminPage() {
    const router = useRouter();
    const { address } = useAccount();
    const { totalBalance, receivers, totalPercentage, updateReceiver, distribute } = useFunds();

    const [percentage, setPercentage] = useState('');
    const [receiver, setReceiver] = useState('');

    useEffect(() => {
        if (address && address != addresses.admin) router.push('/');
    }, [address]);

    return (
        <main className='py-5 flex flex-col items-center gap-y-12'>
            <section className='flex flex-col gap-y-2 text-center'>
                <h1 className='text-3xl text-primary'>C3 Funds Distribution</h1>
                <h3 className='text-xl'>Total BNB Balance {totalBalance}</h3>
                <button className='yellow-button' onClick={distribute}>
                    Distribute
                </button>
            </section>
            <section className='w-1/2 flex flex-col gap-y-3'>
                <input
                    className='p-2 bg-btn-dashboard rounded-lg'
                    type='text'
                    placeholder='Recipient Wallet'
                    onInput={(event) => setReceiver(event.currentTarget.value)}
                />
                <input
                    className='p-2 bg-btn-dashboard rounded-lg'
                    type='text'
                    placeholder='Percentage'
                    onInput={(event) => setPercentage(event.currentTarget.value)}
                />
                <div className='grid grid-cols-3 gap-x-2 items-center justify-between'>
                    <button
                        className='p-2 bg-green-600 rounded-lg cursor-pointer'
                        onClick={() => {
                            if (receiver.length && percentage.length)
                                updateReceiver(Action.Add, receiver, Number(percentage));
                        }}
                    >
                        Add
                    </button>
                    <button
                        className='p-2 bg-red-600 rounded-lg cursor-pointer'
                        onClick={() => {
                            if (receiver.length) updateReceiver(Action.Remove, receiver);
                        }}
                    >
                        Remove
                    </button>
                    <button
                        className='p-2 bg-yellow-600 rounded-lg cursor-pointer'
                        onClick={() => {
                            if (receiver.length && percentage.length)
                                updateReceiver(Action.Update, receiver, Number(percentage));
                        }}
                    >
                        Update
                    </button>
                </div>
            </section>
            <section className='mx-4 flex flex-col gap-y-3'>
                <h2 className='text-xl'>List of Receivers</h2>
                <div className='overflow-hidden rounded-lg border border-stroke-grey'>
                    <table className='w-full text-14px bg-btn-dashboard [&_th,&_td]:p-3.5'>
                        <thead>
                            <tr>
                                <th>No</th>
                                <th>Wallet</th>
                                <th>Percentage</th>
                            </tr>
                        </thead>
                        <tbody className='text-center'>
                            {receivers.map((receiver, index) => (
                                <tr key={index} className='border-t border-stroke-grey'>
                                    <td>{index + 1}</td>
                                    <td className='break-all'>{receiver.receiver}</td>
                                    <td>{receiver.percent}%</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
                <h4 className='text-right'>Total percentage {totalPercentage}%</h4>
            </section>
        </main>
    );
}
