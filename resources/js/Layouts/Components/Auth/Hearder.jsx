import { Icon } from "@iconify/react";

export default function Header({
    title = "Hoje",
    description = "Suas tarefas mais importantes para agora.",
}) {
    return (
        <header className="h-16 border-b border-zinc-800/60 flex items-center justify-between px-6 bg-[#09090b]/80 backdrop-blur-md z-20">
            <div className="min-w-0">
                <h1 className="text-lg font-semibold text-white tracking-tight">
                    {title}
                </h1>

                <p className="text-xs text-zinc-500 mt-0.5">{description}</p>
            </div>

            <div className="flex items-center gap-3">
                <button className="h-9 px-3 rounded-lg border border-zinc-800 text-zinc-400 hover:text-white hover:bg-zinc-900 transition flex items-center gap-2 text-sm">
                    <Icon icon="lucide:sliders-horizontal" />
                    Filtros
                </button>

                <a
                    href={route("tasks.create")}
                    className="h-9 px-4 rounded-lg bg-orange-500 hover:bg-orange-600 text-white text-sm font-medium flex items-center gap-2 transition shadow-lg shadow-orange-500/20"
                >
                    <Icon icon="lucide:plus" />
                    Nova tarefa
                </a>
            </div>
        </header>
    );
}
