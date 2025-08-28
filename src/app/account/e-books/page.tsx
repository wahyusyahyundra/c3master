'use client';

import Image from 'next/image';
import Link from 'next/link';
import EBook from '@/components/ui/e-book';

import { useEffect, useState } from 'react';

import AppDatabase from '@/service/firebaseDb';

import { categories } from '@/constants';

export default function EBooks() {
    const database = new AppDatabase();

    const [searchBook, setSearchBook] = useState('');
    const [searchCategory, setSearchCategory] = useState('All Categories');
    const [books, setBooks] = useState<EBook[]>([]);

    const loadEBooks = async () => {
        const data = await database.loadEBooks(searchCategory, searchBook);
        setBooks(data);
    };

    useEffect(() => {
        loadEBooks();
    }, [searchBook, searchCategory]);

    return (
        <main className='flex flex-col gap-y-8'>
            <section className='flex max-lg:flex-col items-center gap-y-3 justify-between'>
                <Link href={'e-books/upload'} className='w-fit self-start yellow-button'>
                    <Image src={'/images/svg/upload.svg'} alt='upload' width={16} height={16} />
                    Upload E-Book
                </Link>
                <select
                    className='grey-border'
                    name='category'
                    id='category'
                    onChange={(event) =>
                        setSearchCategory(
                            ['All Categories', ...categories][event.currentTarget.selectedIndex]
                        )
                    }
                >
                    {['All Categories', ...categories].map((category) => (
                        <option key={category} value={category}>
                            {category}
                        </option>
                    ))}
                </select>
            </section>
            <section>
                <div className='search-bar'>
                    <Image src={'/images/svg/search.svg'} alt='search' width={16} height={16} />
                    <input
                        onChange={(event) => setSearchBook(event.target.value.toLowerCase())}
                        type='text'
                        placeholder='Search e-books'
                    />
                </div>
            </section>
            <section className='max-lg:flex flex-col grid grid-cols-3 gap-7'>
                {books.map((book) => (
                    <EBook key={book.timestamp} eBook={book} />
                ))}
            </section>
        </main>
    );
}
