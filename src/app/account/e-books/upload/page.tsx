'use client';

import Link from 'next/link';
import Image from 'next/image';
import UploadFile from '@/components/ui/upload-file';

import { useState } from 'react';

import { handleBookUpload } from '@/actions';

import { categories } from '@/constants';
import imageCompression from 'browser-image-compression';

export default function UploadEBook() {
    const [cover, setCover] = useState<File>();
    const [book, setBook] = useState<File>();

    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [category, setCategory] = useState(categories[0]);

    return (
        <main className='flex flex-col gap-8'>
            <section>
                <Link href={'/account/e-books'} className='w-fit yellow-button'>
                    <Image
                        src={'/images/svg/arrow-back-black.svg'}
                        alt='arrow'
                        width={18}
                        height={18}
                    />
                    Back
                </Link>
            </section>
            <section className='flex flex-col gap-y-6 dashboard-section'>
                <UploadFile
                    file={cover}
                    setFile={setCover}
                    name='E-Book Cover'
                    supportedTypes={['.jpg', '.png', '.jpeg']}
                />
                <div className='flex gap-x-6'>
                    <div className='w-full'>
                        <h5 className='text-14px mb-2'>E-Book Title</h5>
                        <input
                            className='w-full grey-border'
                            type='text'
                            value={title}
                            placeholder='Enter E-Book Name'
                            onInput={(event) => setTitle(event.currentTarget.value ?? '')}
                        />
                    </div>
                    <div className='w-full'>
                        <h5 className='text-14px mb-2'>Category</h5>
                        <select
                            className='w-full grey-border'
                            name='category'
                            id='category'
                            onChange={(event) =>
                                setCategory(categories[event.currentTarget.selectedIndex])
                            }
                        >
                            {categories.map((category) => (
                                <option key={category} value={category}>
                                    {category}
                                </option>
                            ))}
                        </select>
                    </div>
                </div>
                <div className='w-full'>
                    <h5 className='text-14px mb-2'>Description</h5>
                    <textarea
                        className='w-full grey-border'
                        name='description'
                        id='description'
                        value={description}
                        placeholder='Enter e-book description'
                        onInput={(event) => setDescription(event.currentTarget.value ?? '')}
                    ></textarea>
                </div>
                <UploadFile
                    file={book}
                    setFile={setBook}
                    name='Book'
                    supportedTypes={['application/pdf']}
                />
                <div className='flex gap-x-4'>
                    <button
                        className='yellow-button'
                        onClick={async () => {
                            if (!cover) return;
                            const options = {
                                maxSizeMB: 1,
                                maxWidthOrHeight: 640,
                                useWebWorker: true,
                            };
                            handleBookUpload(
                                await imageCompression(cover, options),
                                book,
                                title,
                                description,
                                category
                            ).then(() => alert('Uploaded'));
                        }}
                    >
                        Upload E-Book
                    </button>
                    <button
                        className='grey-border cursor-pointer'
                        onClick={() => {
                            setCover(undefined);
                            setBook(undefined);
                            setTitle('');
                            setDescription('');
                        }}
                    >
                        Cancel
                    </button>
                </div>
            </section>
            <section className='flex flex-col gap-y-2 dashboard-section'>
                <h3 className='mb-2 text-lg font-semibold'>Upload Guidelines</h3>
                <div className='flex items-center gap-x-2 text-14px'>
                    <Image src={'/images/svg/check.svg'} alt='check' width={14} height={14} />
                    Only PDF format is accepted
                </div>
                <div className='flex items-center gap-x-2 text-14px'>
                    <Image src={'/images/svg/check.svg'} alt='check' width={14} height={14} />
                    Content must be original or you must have rights to share
                </div>
                <div className='flex items-center gap-x-2 text-14px'>
                    <Image src={'/images/svg/check.svg'} alt='check' width={14} height={14} />
                    Ensure content is related to cryptocurrency education
                </div>
                <div className='flex items-center gap-x-2 text-14px'>
                    <Image src={'/images/svg/check.svg'} alt='check' width={14} height={14} />
                    Maximum file size of 50MB per upload
                </div>
            </section>
        </main>
    );
}
