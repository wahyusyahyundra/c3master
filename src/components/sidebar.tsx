'use client';

import Link from 'next/link';
import Image from 'next/image';

import { useContext, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { usePathname } from 'next/navigation';
import { useAccount, useDisconnect } from 'wagmi';

import { SidebarContext } from '@/context/SidebarProvider';

import sidebar from '@/content/sidebar.json';
import { networks } from '@/config/wagmi';

export default function Sidebar() {
    const router = useRouter();
    const pathname = usePathname();

    const { isOpen, setIsOpen } = useContext(SidebarContext);
    const { isDisconnected, chainId } = useAccount();
    const { disconnect } = useDisconnect();

    useEffect(() => {
        if (isDisconnected || chainId != networks[0].id) router.push('/');
    }, [isDisconnected, chainId]);

    return (
        <nav
            className={`${
                isOpen ? 'translate-x-0' : '-translate-x-80'
            } lg:translate-0 transition-transform duration-300 fixed z-10 w-[284px] h-dvh p-8 bg-background-sidebar`}
            onClick={() => setIsOpen(false)}
        >
            <div className='mb-6 flex items-center gap-x-3'>
                <Image
                    src={'/images/svg/yellow-logo.svg'}
                    alt='logo'
                    className='w-8 h-8'
                    width={32}
                    height={32}
                />
                <h4 className='leading-5'>
                    Crypto Cycle <br />
                    <span className='font-bold text-primary'>Community</span>
                </h4>
            </div>
            <section className='flex flex-col gap-y-2'>
                {sidebar.map(({ name, link, img }) => (
                    <Link
                        key={name}
                        className={`flex items-center gap-x-3 p-3.5 pl-3 pr-3 ${
                            pathname.includes(link) ? 'bg-btn-dashboard border border-primary' : ''
                        } rounded-lg`}
                        href={link}
                    >
                        <Image src={img} alt={name} width={16} height={16} />
                        {name}
                    </Link>
                ))}
            </section>
            <button
                className='w-full p-3 mt-24 flex items-center justify-center gap-x-2 bg-red rounded-lg cursor-pointer'
                onClick={() => disconnect()}
            >
                <Image src={'/images/svg/exit.svg'} alt={'exit'} width={24} height={24} />
                Logout
            </button>
        </nav>
    );
}
