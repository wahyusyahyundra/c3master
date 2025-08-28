'use client';

import Image from 'next/image';

import { cutWallet, addressToId } from '@/utils';

import { Address, zeroAddress } from 'viem';

export default function TreeItem({
    address,
    level,
    setDirectOwner,
}: {
    address: Address;
    level: number;
    setDirectOwner: React.Dispatch<React.SetStateAction<`0x${string}` | undefined>>;
}) {
    return (
        <section className='xl:w-fit max-xl:w-fit flex flex-col max-xl:items-center gap-y-2 dashboard-section-yellow-to-green max-xl:p-1.5 max-xl:pt-3 max-xl:pb-3 font-poppins'>
            <div className='max-xl:flex grid grid-cols-2'>
                <Image
                    className='w-12 h-12'
                    src={'/images/user-logo.png'}
                    alt='logo'
                    width={128}
                    height={128}
                />
                <h4 className='font-semibold max-xl:hidden'>{cutWallet(address, 7)}</h4>
                <h5 className='text-14px max-xl:hidden'>Level {level}</h5>
            </div>
            <h5 className='text-14px'>ID: {addressToId(address)}</h5>
            <button
                className='pl-3.5 pr-3.5 max-xl:pr-2 max-xl:pl-2 flex flex-wrap items-center justify-center gap-x-1 green-royalty-users rounded-full cursor-pointer'
                onClick={() => {
                    if (address != zeroAddress) setDirectOwner(address);
                }}
            >
                <Image src='/images/svg/green-arrow.svg' alt='green-arrow' width={24} height={24} />
                See Tree
            </button>
        </section>
    );
}
