import { initializeApp } from 'firebase/app';
import { FirebaseStorage, getDownloadURL, getStorage, ref, uploadBytes } from 'firebase/storage';

import config from '@/config/firebase.json';
import { getAuth, signInWithEmailAndPassword } from 'firebase/auth';

export default class FileStorage {
    private storage: FirebaseStorage;
    isAuth: boolean = false;

    constructor() {
        const app = initializeApp(config);
        this.storage = getStorage(app);
    }

    async authenticate() {
        if (this.isAuth) return;
        const auth = getAuth();
        await signInWithEmailAndPassword(
            auth,
            process.env.FIREBASE_ADMIN as string,
            process.env.FIREBASE_PASSWORD as string
        );
        this.storage = getStorage(auth.app);
        this.isAuth = true;
    }

    async uploadFiles(name: string, cover: File, book: File, timestamp: number): Promise<string[]> {
        await this.authenticate();
        const files = [cover, book];
        const links = [];

        for (let i = 0; i < files.length; i++) {
            const file = files[i];

            const storageRef = ref(this.storage, `book/${name}_${timestamp}/${file.name}`);
            const result = await uploadBytes(storageRef, file);

            const downloadURL = await getDownloadURL(result.ref);
            links.push(downloadURL);
        }

        return links;
    }
}
