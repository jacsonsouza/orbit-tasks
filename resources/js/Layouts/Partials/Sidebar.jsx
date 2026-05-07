import { Icon } from "@iconify/react";

export default function Sidebar({ user }) {
    return (
        <aside className="w-64 h-full shrink-0 border-r border-zinc-800/50 flex flex-col bg-[#0c0c0e] z-30">
            <header className="p-6 flex items-center gap-3">
                <div className="w-8 h-8 bg-orange-500 rounded-lg flex items-center justify-center"></div>
                <span className="text-xl font-bold tracking-tight text-white">
                    Orbit
                </span>
            </header>

            <nav className="flex-1 px-4 space-y-1 overflow-y-auto custom-scrollbar">
                <div className="py-4">
                    <span className="text-[10px] uppercase font-bold text-zinc-500 tracking-widest mb-3 px-2">
                        Menu Principal
                    </span>

                    <a
                        href=""
                        className="flex items-center gap-3 px-3 py-2 rounded-lg transition-all group text-zinc-400 hover:text-white hover:bg-zinc-900"
                    >
                        <Icon
                            icon="lucide:inbox"
                            className="text-lg group-hover:text-orange-500"
                        />
                        Entrada
                    </a>

                    <a
                        href=""
                        className="flex items-center gap-3 px-3 py-2 rounded-lg transition-all group text-zinc-400 hover:text-white hover:bg-zinc-900"
                    >
                        <Icon
                            icon="lucide:calendar-days"
                            className="text-lg text-orange-500"
                        />
                        Hoje
                    </a>

                    <a
                        href=""
                        className="flex items-center gap-3 px-3 py-2 rounded-lg transition-all group text-zinc-400 hover:text-white hover:bg-zinc-900"
                    >
                        <Icon
                            icon="lucide:calendar-range"
                            className="text-lg group-hover:text-orange-500"
                        />
                        Próximos
                    </a>
                </div>

                <div className="py-4 border-t border-zinc-800/50">
                    <div className="flex items-center justify-between mb-3 px-2">
                        <p className="text-[10px] uppercase font-bold text-zinc-500 tracking-widest">
                            Projetos
                        </p>
                        <button className="text-zinc-500 hover:text-orange-500 transition-colors">
                            <Icon icon="lucide:plus" />
                        </button>
                    </div>

                    <ul className="space-y-1">
                        <li>
                            <a
                                href=""
                                className="flex items-center gap-3 px-3 py-2 rounded-lg group transition-all text-zinc-400 hover:text-white hover:bg-zinc-900"
                            >
                                <span className="w-2 h-2 rounded-full bg-orange-500"></span>
                                <span className="text-sm">Trabalho</span>
                            </a>
                        </li>

                        <li>
                            <a
                                href=""
                                className="flex items-center gap-3 px-3 py-2 rounded-lg group transition-all text-zinc-400 hover:text-white hover:bg-zinc-900"
                            >
                                <span className="w-2 h-2 rounded-full bg-green-500"></span>
                                <span className="text-sm">Pessoal</span>
                            </a>
                        </li>

                        <li>
                            <a
                                href=""
                                className="flex items-center gap-3 px-3 py-2 rounded-lg group transition-all text-zinc-400 hover:text-white hover:bg-zinc-900"
                            >
                                <span className="w-2 h-2 rounded-full bg-blue-500"></span>
                                <span className="text-sm">Estudos</span>
                            </a>
                        </li>
                    </ul>
                </div>
            </nav>

            <div className="p-4 border-t border-zinc-800/50">
                <button className="flex items-center gap-3 w-full p-2 hover:bg-zinc-900 rounded-xl transition-all">
                    <img
                        src="https://api.dicebear.com/7.x/avataaars/svg?seed=Felix"
                        className="w-8 h-8 rounded-full bg-zinc-800"
                    ></img>

                    <div className="text-left">
                        <p className="text-xs font-semibold text-white">
                            {user.name}
                        </p>
                        <p className="text-xs font-semibold text-white">
                            Plano Pro
                        </p>
                    </div>

                    <Icon
                        icon="lucide:settings"
                        className="ml-auto text-zinc-500 text-lg"
                    />
                </button>
            </div>
        </aside>
    );
}
