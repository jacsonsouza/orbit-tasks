import { usePage } from '@inertiajs/react';

import Sidebar from '@/Layouts/Partials/Sidebar';
import Header from '@/Layouts/Partials/Header';

export default function AuthenticatedLayout({ children }) {
    const user = usePage().props.auth.user;

    return (
        <div className='flex h-screen bg-zinc-950 overflow-hidden'>
            <Sidebar user={user}/>

            <div className='flex-1 flex flex-col min-w-0'>
                <Header/>

                <main className='flex-1 flex flex-col min-w-0'>
                    {children}
                </main>
            </div>
        </div>
    );
}
