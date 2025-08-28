'use client';

import Link from 'next/link';
import Image from 'next/image';

import { convertFileSize } from '@/utils';

export default function EBook({ eBook }: { eBook: EBook }) {
    return (
        <div className='p-6 pr-3.5 pl-3.5 flex flex-col gap-y-3.5 bg-btn-dashboard rounded-lg'>
            <Image
                src={eBook.image}
                alt='image'
                width={320}
                height={160}
                className='w-xs h-40 self-center'
            />
            <h3 className='text-lg'>{eBook.title}</h3>
            <h5 className='text-14px'>{eBook.description}</h5>
            <div className='flex items-center justify-between'>
                <h5 className='text-14px'>{convertFileSize(eBook.size)}</h5>
                <Link href={eBook.file} target='_blank' className='yellow-button'>
                    Download
                </Link>
            </div>
        </div>
    );
}
