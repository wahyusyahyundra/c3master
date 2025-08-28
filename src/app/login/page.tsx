'use client';

import Image from 'next/image';
import Link from 'next/link';
import Header from '@/components/header';
import Footer from '@/components/footer';

import { useAccount, useConnect } from 'wagmi';
import { useRouter, useSearchParams } from 'next/navigation';
import { Suspense, useEffect } from 'react';

import { networks } from '@/config/wagmi';

function Login() {
    const searchParams = useSearchParams();
    const router = useRouter();

    const { connectors, connect } = useConnect();
    const { isConnected, chainId } = useAccount();

    useEffect(() => {
        const query = searchParams.get('referrer');
        if (isConnected && chainId == networks[0].id)
            router.push(`/account/dashboard${query ? `?referrer=${query}` : ''}`);
    }, [isConnected, searchParams, chainId]);

    return (
        <main className='w-dvw h-dvh flex flex-col justify-between'>
            <Header />
            <Image
                className='-z-1 absolute -translate-y-70'
                src={'/images/radial-blur.svg'}
                alt='blur'
                fill
            />
            <div className='max-lg:mb-16 max-lg:mt-16 flex flex-col items-center justify-center'>
                <section className='lg:w-[448px] max-lg:ml-5 max-lg:mr-5 p-8 flex flex-col items-center justify-center gap-y-8 bg-login rounded-2xl'>
                    <div className='flex flex-col items-center gap-y-2'>
                        <Image
                            src={'/images/login/wallet.svg'}
                            alt='wallet'
                            width={36}
                            height={36}
                        />
                        <h2 className='text-2xl'>Connect Your Wallet</h2>
                        <h4>Access C3 using your Web3 wallet</h4>
                    </div>
                    <div className='w-full flex flex-col gap-y-4'>
                        <button
                            className='w-full yellow-button'
                            onClick={() => connect({ connector: connectors[0] })}
                        >
                            <Image src={'/images/login/eth.svg'} alt='eth' width={16} height={16} />
                            Connect MetaMask
                        </button>
                        <button
                            className='w-full secondary-button'
                            onClick={() => {
                                const connector = connectors.find(
                                    (item) => item.name == 'Trust Wallet'
                                );
                                if (connector) connect({ connector });
                            }}
                        >
                            <Image
                                src={'/images/login/wallet.svg'}
                                alt='wallet'
                                width={16}
                                height={16}
                            />
                            Connect Trust Wallet
                        </button>
                        <button
                            className='w-full secondary-button'
                            onClick={() => connect({ connector: connectors[1] })}
                        >
                            <Image
                                src={'/images/login/wallet.svg'}
                                alt='wallet'
                                width={16}
                                height={16}
                            />
                            Connect WalletConnect
                        </button>
                    </div>
                    <h5 className='text-14px text-center'>
                        By connecting your wallet, you agree to our{' '}
                        <Link className='underline' href='/terms'>
                            Terms of Service
                        </Link>{' '}
                        and{' '}
                        <Link className='underline' href={'/policy'}>
                            Privacy Policy
                        </Link>
                    </h5>
                </section>
                <div className='mt-6 flex flex-col items-center'>
                    <h4>New to Web3?</h4>
                    <Link className='underline' href={'/learn'}>
                        Learn how to create a wallet
                    </Link>
                </div>
            </div>
            <Footer />
        </main>
    );
}

export default function Suspended() {
    return (
        <Suspense>
            <Login />
        </Suspense>
    );
}
