'use client';

import Image from 'next/image';
import Link from 'next/link';

export default function Header() {
    return (
        <header className='z-10 p-3.5 pl-8 pr-8 md flex items-center justify-center bg-header border-b border-[#212429]'>
            <div className='flex items-center gap-x-28'>
                <Link href={'/'} className='flex items-center gap-x-3 cursor-pointer'>
                    <Image src={'/images/svg/logo.svg'} alt='logo' width={32} height={32} />
                    <h3 className='text-xl max-lg:text-base'>
                        Crypto Cycle <br />
                        Community
                    </h3>
                </Link>
                <div className='max-lg:hidden flex gap-x-12 font-manrope text-14px'>
                    <Link href={'/#features'}>Features</Link>
                    <Link href={'/#how-it-works'}>How it works</Link>
                    <Link href={'/#testimonials'}>Testimonials</Link>
                </div>
                <div className='flex items-center gap-4'>
                    <Link href={'/login'}>Login</Link>
                    <Link className='yellow-button' href={'/login'}>
                        Join Now
                    </Link>
                </div>
            </div>
        </header>
    );
}
