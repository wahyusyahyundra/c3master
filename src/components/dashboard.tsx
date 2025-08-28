'use client';

import Image from 'next/image';
import DashboardItem from '@/components/ui/dashboard-item';
import { CopyButton } from '@lobehub/ui';

import useContract from '@/hooks/useContract';
import { useEffect, useState } from 'react';

import { convertBNBtoUSD } from '@/service/uniswap';

import { levelNames } from '@/constants';
import { Address } from 'viem/accounts';

import { formatUnits } from 'viem';
import { addressToId, amountToBNB, timestampToMonth } from '@/utils';

export function ClaimRoyalty({
    user,
    className,
    fetchUser,
}: {
    className?: string;
    user: User;
    fetchUser: () => void;
}) {
    const { collectRoyalties } = useContract();

    return (
        <div className={`dashboard-section gap-y-4 ${className}`}>
            <DashboardItem
                name='Total Royalty Income'
                data={amountToBNB(user.royaltyIncome)}
                image='present'
            />
            <DashboardItem
                name='Royalty Claims'
                data={amountToBNB(user.royaltyToClaim)}
                image='crown'
            />
            <button
                className='yellow-button pt-3.5 pb-3.5'
                onClick={async () => {
                    await collectRoyalties();
                    fetchUser();
                }}
            >
                <Image src={'/images/svg/approve.svg'} alt='approve' width={18} height={18} />
                Claim Royalty
            </button>
        </div>
    );
}

export function UserTab({ user, className }: { className?: string; user: User }) {
    return (
        <div
            className={`h-full dashboard-section max-lg:flex-row max-lg:gap-x-6 items-center ${className}`}
        >
            <Image
                className='w-3/5 h-auto mb-auto'
                src={'/images/user-logo.png'}
                alt='logo'
                width={512}
                height={512}
            />
            <div className='self-start flex flex-col max-lg:items-center max-lg:text-center'>
                <h3 className='text-xl'>User ID {addressToId(user.owner)}</h3>
                <h4>Member since {timestampToMonth(user.registerTimestamp)}</h4>
                <div className='mt-3 w-fit p-3 pt-1 pb-1 bg-item-background border border-stroke-grey rounded-lg'>
                    {levelNames[Math.max(user.level - 1, 0)]}
                </div>
            </div>
        </div>
    );
}

export function TotalIncome({ income, className }: { className?: string; income: bigint }) {
    const [totalUSD, setTotalUSD] = useState('0.000');

    useEffect(() => {
        convertBNBtoUSD(Number(formatUnits(income, 18))).then((data) =>
            setTotalUSD(data.toFixed(3))
        );
    }, [income]);

    return (
        <section
            className={`p-6 col-span-2 flex items-center justify-between yellow-gradinent rounded-lg text-black font-poppins ${className}`}
        >
            <div>
                <h4>Total Income</h4>
                <h2 className='text-3xl font-bold'>{amountToBNB(income)}</h2>
                <h4>≈ {totalUSD} USD</h4>
            </div>
            <Image src={'/images/svg/wallet.svg'} alt='wallet' width={36} height={36} />
        </section>
    );
}

export function ReferralLink({ address, className }: { className?: string; address: Address }) {
    return (
        <div className={`col-span-2 h-fit pt-4 pb-4 p-6 yellow-in-between rounded-lg ${className}`}>
            <h5 className='text-14px font-semibold'>Referral Link</h5>
            <div className='flex gap-x-3'>
                <h5 className='underline italic'>
                    {`${process.env.NEXT_PUBLIC_APP_URL}/login?referrer=${address}`.slice(0, 40)}
                    ...
                </h5>
                <CopyButton
                    content={`${process.env.NEXT_PUBLIC_APP_URL}/login?referrer=${address}`}
                    color='white'
                />
            </div>
        </div>
    );
}
