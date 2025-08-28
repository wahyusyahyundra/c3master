'use client';

import Image from 'next/image';
import Sidebar from '@/components/sidebar';
import LoadingScreen from '@/components/ui/loading-screen';

import { UserProvider } from '@/context/UserProvider';
import { SidebarContext } from '@/context/SidebarProvider';

import { usePathname } from 'next/navigation';
import { useContext, useMemo } from 'react';
import { useAccount } from 'wagmi';

import accountHeader from '@/content/account-header.json';

import { cutWallet } from '@/utils';

export default function AccountLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    const pathname = usePathname();
    const { setIsOpen } = useContext(SidebarContext);

    const { address } = useAccount();

    const headerText = useMemo(() => {
        const array = pathname.split('/');
        //@ts-ignore
        return accountHeader[array[array.length - 1]];
    }, [pathname]);

    return (
        <UserProvider>
            <LoadingScreen />
            <Sidebar />
            <div className='lg:ml-[284px]  lg:p-8 p-5'>
                <header className='mb-8 flex justify-between text-white'>
                    <section className='w-full font-poppins lg:hidden flex items-center justify-between'>
                        <button className='yellow-button p-2' onClick={() => setIsOpen(true)}>
                            <Image
                                src={'/images/svg/lines.svg'}
                                alt='sidebar'
                                width={21}
                                height={16}
                            />
                        </button>
                        <h3 className='text-2xl'>{headerText.name}</h3>
                    </section>
                    <section className='font-poppins max-lg:hidden'>
                        <h3 className='text-2xl font-bold'>{headerText.name}</h3>
                        <h4>{headerText.text}</h4>
                    </section>
                    <section className='max-lg:hidden flex items-center gap-x-6'>
                        <div className='flex items-center gap-x-3'>
                            <div className='p-2 flex items-center justify-center h-full bg-white rounded-lg'>
                                <Image src={'/images/svg/id.svg'} alt='id' width={18} height={18} />
                            </div>
                            <div>
                                <h6>Wallet Address</h6>
                                <h5>{address ? cutWallet(address) : 'XXXXXXXXXX'}</h5>
                            </div>
                        </div>
                        <Image
                            src={'/images/svg/notification.svg'}
                            alt='notification'
                            width={18}
                            height={18}
                        />
                    </section>
                </header>
                {children}
            </div>
        </UserProvider>
    );
}
