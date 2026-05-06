import { Icon } from "@iconify/react";

export default function Header() {
    return (
        <header className='h-16 border-b border-zinc-800/50 flex items-center justify-between px-8 bg-[#09090b]/80 backdrop-blur-md z-20'>
            <div className='flex items-center gap-6'>
                <h2 className='text-xl text-white font-semibold tracking-tight'>
                    Dashboard
                </h2>

                <div className='flex items-center bg-zinc-900 p-1 rounded-lg border border-zinc-800'>
                    <button className='px-3 py-1 text-xs font-medium rounded-md flex items-center gap-2 transition-all bg-zinc-800 text-white shadow-sm'>
                        <Icon icon="lucide:layout-list" />
                        Lista
                    </button>

                    <button className='px-3 py-1 text-xs font-medium rounded-md flex items-center gap-2 transition-all text-zinc-400 hover:text-white'>
                        <Icon icon="lucide:layout-grid" />
                        Kanban
                    </button>

                    <button className='px-3 py-1 text-xs font-medium rounded-md flex items-center gap-2 transition-all text-zinc-400 hover:text-white'>
                        <Icon icon="lucide-calendar" />
                        Calendário
                    </button>
                </div>
            </div>

            <div className='flex items-center gap-4'>
                <div className='relative hidden md:block'>
                    <Icon icon="lucide:search" className='absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500' />
                    
                    <input
                        type="text"
                        placeholder='Buscar Tarefas...'
                        className='bg-zinc-900 border border-zinc-800 text-xs rounded-full py-2 pl-10 pr-4 w-64 focus:outline-none focus:ring-1 focus:ring-orange-500/50 focus:border-orange-500 transition-all'
                    />
                </div>

                <a 
                    href={route('tasks.create')}
                    className='bg-orange-500 hover:bg-orange-600 text-white px-4 py-2 rounded-lg text-sm font-semibold flex items-center gap-2 transition-all shadow-lg shadow-orange-500/20'
                >
                    <Icon icon="lucide:plus"/>
                    Nova Tarefa
                </a>
            </div>
        </header>
    );
}