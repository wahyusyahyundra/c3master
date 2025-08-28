'use client';

import { createContext, Dispatch, SetStateAction, useState } from 'react';

export const SidebarContext = createContext<{
    isOpen: boolean;
    setIsOpen: Dispatch<SetStateAction<boolean>>;
}>({ isOpen: false, setIsOpen: () => {} });

export function SidebarProvider({ children }: { children: React.ReactNode }) {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <SidebarContext.Provider value={{ isOpen, setIsOpen }}>{children}</SidebarContext.Provider>
    );
}
