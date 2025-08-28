'use client';

import Link from 'next/link';
import Image from 'next/image';
import Header from '@/components/header';
import Footer from '@/components/footer';

import features from '@/content/features.json';
import howWorks from '@/content/how-c3-works.json';
import testimonials from '@/content/testimonials.json';

export default function Home() {
    return (
        <main>
            <Header />
            <div className='p-24 max-lg:p-4 max-lg:pt-16 max-lg:pb-16 flex flex-col gap-y-36'>
                <section className='flex flex-col items-center text-center'>
                    <h1 className='text-7xl max-lg:text-5xl [font-weight:900]'>
                        Understand Crypto. Earn Smart. Build Wealth.
                    </h1>
                    <h3 className='text-xl mt-6 not-odd:mb-14'>
                        Join our community-driven platform to learn cryptocurrency trading while
                        earning through our innovative 2x matrix system.
                    </h3>
                    <Link href={'/login'} className='yellow-button'>
                        Get Started{' '}
                        <Image
                            src={'/images/svg/arrow-next.svg'}
                            alt='arrow'
                            width={9}
                            height={9}
                        />
                    </Link>
                </section>
                <section id='features'>
                    <h2 className='pb-16 text-4xl text-center font-bold'>Explore Our Feature</h2>
                    <div className='grid grid-cols-3 max-lg:grid-cols-1 gap-x-20 gap-y-11'>
                        {features.map(({ img, name, description }, index) => (
                            <div key={index} className='max-lg:w-3/4'>
                                <div className='flex items-center gap-x-1.5'>
                                    <Image
                                        src={`/images/landing-features/${img}.svg`}
                                        alt='feature'
                                        width={30}
                                        height={30}
                                    />
                                    <h5 className='text-14px font-bold'>{name}</h5>
                                </div>
                                <h6 className='mt-1.5 text-[0.75rem] font-medium'>{description}</h6>
                            </div>
                        ))}
                    </div>
                </section>
                <section id='how-it-works'>
                    <h2 className='pb-16 text-4xl text-center font-bold'>How C3 Works</h2>
                    <div className='flex max-lg:flex-col gap-y-9 justify-between'>
                        {howWorks.map(({ title, description }, index) => (
                            <div key={index} className='flex flex-col items-center'>
                                <div className='step-circle'>{index + 1}</div>
                                <h4 className='mt-4 mb-4'>{title}</h4>
                                <h4 className='text-primary'>{description}</h4>
                            </div>
                        ))}
                    </div>
                </section>
                <section id='testimonials'>
                    <h2 className='pb-16 text-4xl text-center font-bold'>
                        Community Success Stories
                    </h2>
                    <section className='flex max-lg:flex-col gap-y-9 gap-x-28'>
                        {testimonials.map(({ name, comment, position }, index) => (
                            <div key={index} className='dashboard-section'>
                                <Image
                                    src={'/images/svg/person.svg'}
                                    alt='person'
                                    width={64}
                                    height={64}
                                />
                                <h4 className='mt-5 mb-5'>{comment}</h4>
                                <h4>
                                    <span className='font-bold'>{name}</span> <br /> {position}
                                </h4>
                            </div>
                        ))}
                    </section>
                </section>
            </div>
            <Footer />
        </main>
    );
}
