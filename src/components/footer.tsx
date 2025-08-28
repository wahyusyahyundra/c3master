import Image from 'next/image';
import Link from 'next/link';

import footer from '@/content/footer.json';

export default function Footer() {
    return (
        <footer className='z-10 p-8 flex flex-col lg:flex-row items-center justify-center bg-btn-dashboard'>
            <div className='w-full flex max-lg:flex-col gap-y-4 gap-x-56 items-end max-lg:justify-end justify-center'>
                <h5 className='text-14px text-secondary-text'>Crypto Cycle Community - 2025</h5>
                <div className='p-3 pt-0.5 pb-0.5 flex items-center gap-x-2 border border-secondary-text rounded-4xl'>
                    <div className='w-2 h-2 bg-[#11A844] rounded-full' />
                    <h5 className='text-14px text-secondary-text'>Operating System</h5>
                </div>
                <div className='flex items-center gap-x-6'>
                    {Object.entries(footer).map(([platform, link]) => (
                        <Link href={link} key={platform}>
                            <Image
                                src={`/images/social/${platform}.svg`}
                                alt={platform}
                                width={22}
                                height={22}
                            />
                        </Link>
                    ))}
                </div>
            </div>
        </footer>
    );
}
