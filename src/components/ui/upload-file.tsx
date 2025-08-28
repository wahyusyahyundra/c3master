'use client';

import Image from 'next/image';
import { useRef } from 'react';

interface Props {
    file: File | undefined;
    setFile: React.Dispatch<React.SetStateAction<File | undefined>>;
    name: string;
    supportedTypes: string[];
}

export default function UploadFile({ file, setFile, name, supportedTypes }: Props) {
    const inputField = useRef<HTMLInputElement | null>(null);

    const handleFileUpload = (event: any) => {
        event.preventDefault();

        const uploaded: FileList = event.dataTransfer
            ? event.dataTransfer.files
            : event.currentTarget.files;

        if (uploaded[0].size > 50 * 1024 * 1024) return;

        setFile(uploaded[0]);
    };

    return (
        <section>
            <h5 className=' text-14px font-semibold mb-2'>Upload {name}</h5>
            <div onClick={() => inputField.current?.click()}>
                <input
                    className='hidden'
                    type='file'
                    id={name}
                    accept={supportedTypes.join()}
                    ref={inputField}
                    onInput={handleFileUpload}
                />
                <div
                    className='flex flex-col items-center gap-y-2.5 dashboard-section cursor-pointer'
                    onDrop={handleFileUpload}
                    onDragOver={(event) => event.preventDefault()}
                >
                    <Image
                        src={'/images/svg/upload-file.svg'}
                        alt='upload'
                        width={45}
                        height={45}
                    />
                    {file && <h5 className='text-14px'>{file.name}</h5>}
                    <h5 className='text-14px text-secondary-text'>
                        Drag and drop your{' '}
                        {supportedTypes.map((type, index) => {
                            const showType = type.includes('.') ? type : `.${type.split('/')[1]}`;
                            return index != supportedTypes.length - 1 ? showType + ', ' : showType;
                        })}{' '}
                        file here, or click to browse
                    </h5>
                    <h5 className='text-[0.75rem]'>Maximum file size: 50MB</h5>
                </div>
            </div>
        </section>
    );
}
