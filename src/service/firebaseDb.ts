import { initializeApp } from 'firebase/app';
import { collection, doc, Firestore, getDocs, getFirestore, setDoc } from 'firebase/firestore';
import { limit, orderBy, where, query } from 'firebase/firestore';

import { Address } from 'viem/accounts';

import config from '@/config/firebase.json';
import { getAuth, signInWithEmailAndPassword } from 'firebase/auth';

export default class AppDatabase {
    private db: Firestore;
    isAuth = false;

    constructor() {
        const app = initializeApp(config);
        this.db = getFirestore(app);
    }

    private async auth() {
        if (this.isAuth) return;
        const auth = getAuth();
        await signInWithEmailAndPassword(
            auth,
            process.env.FIREBASE_ADMIN as string,
            process.env.FIREBASE_PASSWORD as string
        );
        this.db = getFirestore(auth.app);
        this.isAuth = true;
    }

    async addActivity(user: Address, newLevel?: number, referralId?: string) {
        if (!this.isAuth) await this.auth();

        const data: any = { timestamp: Math.floor(Date.now() / 1000) };
        if (newLevel) data.newLevel = newLevel;
        else data.referralId = referralId;

        await setDoc(doc(this.db, 'info', user, 'activity', data.timestamp.toString()), data);
    }

    async loadActivities(user: Address, returnLimit?: number): Promise<Activity[]> {
        let activityQuery = query(
            collection(this.db, 'info', user, 'activity'),
            orderBy('timestamp', 'desc'),
            limit(returnLimit ?? 10)
        );
        const snapshot = await getDocs(activityQuery);

        if (snapshot.empty) return [];
        return snapshot.docs.map((snap) => snap.data()) as Activity[];
    }

    async uploadEBookData(eBook: EBook) {
        if (!this.isAuth) await this.auth();
        await setDoc(doc(this.db, 'eBook', eBook.title), eBook);
    }

    async loadEBooks(category: string, name?: string): Promise<EBook[]> {
        let bookQuery = query(
            collection(this.db, 'eBook'),
            orderBy('timestamp', 'desc'),
            limit(10)
        );

        if (category != 'All Categories')
            bookQuery = query(bookQuery, where('category', '==', category));
        if (name)
            bookQuery = query(
                bookQuery,
                where('searchName', '>=', name),
                where('searchName', '<=', name + '\uf8ff')
            );

        const snapshot = await getDocs(bookQuery);

        if (snapshot.empty) return [];
        const books = snapshot.docs.map((snap) => snap.data());
        return books.sort((a, b) => a.timestamp - b.timestamp) as any;
    }
}
