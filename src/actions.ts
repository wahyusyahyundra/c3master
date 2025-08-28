'use server';

import AppDatabase from './service/firebaseDb';
import FileStorage from './service/firebaseStorage';

import imageCompression from 'browser-image-compression';

export async function handleBookUpload(
    cover: File | undefined,
    book: File | undefined,
    title: string,
    description: string,
    category: string
) {
    if (!cover || !book || !title || !description) return;

    const database = new AppDatabase();
    const storage = new FileStorage();

    const timestamp = Date.now();

    const [coverLink, fileLink] = await storage.uploadFiles(title, cover, book, timestamp);

    await database.uploadEBookData({
        image: coverLink,
        title,
        searchName: title.toLowerCase(),
        description,
        size: book.size,
        file: fileLink,
        timestamp,
        category,
    });
}
