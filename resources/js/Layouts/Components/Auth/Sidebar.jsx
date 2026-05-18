import { Icon } from "@iconify/react";

const mainItems = [
    {
        label: "Entrada",
        icon: "lucide:inbox",
        href: "",
        count: 8,
    },
    {
        label: "Hoje",
        icon: "lucide:calendar-days",
        href: "",
        count: 3,
    },
    {
        label: "Próximas",
        icon: "lucide:calendar-range",
        href: "",
        count: 12,
    },
    {
        label: "Concluídas",
        icon: "lucide:check-circle-2",
        href: "",
    },
];

const projects = [
    {
        label: "Trabalho",
        href: "",
        color: "bg-orange-500",
    },
    {
        label: "Pessoal",
        href: "",
        color: "bg-green-500",
    },
    {
        label: "Estudos",
        href: "",
        color: "bg-blue-500",
    },
];

function NavItem({ item, active = false }) {
    return (
        <a
            href={item.href}
            className={[
                "flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition group",
                active
                    ? "bg-orange-500/10 text-white"
                    : "text-zinc-400 hover:text-white hover:bg-zinc-900",
            ].join(" ")}
        >
            <Icon
                icon={item.icon}
                className={[
                    "text-lg shrink-0",
                    active
                        ? "text-orange-500"
                        : "text-zinc-500 group-hover:text-orange-500",
                ].join(" ")}
            />

            <span className="truncate">{item.label}</span>

            {item.count !== undefined && (
                <span
                    className={[
                        "ml-auto text-[11px] px-1.5 py-0.5 rounded-md",
                        active
                            ? "bg-orange-500/20 text-orange-300"
                            : "bg-zinc-900 text-zinc-500",
                    ].join(" ")}
                >
                    {item.count}
                </span>
            )}
        </a>
    );
}

export default function Sidebar({ user, active = "Hoje" }) {
    return (
        <aside className="w-64 h-full shrink-0 border-r border-zinc-800/60 flex flex-col bg-[#0c0c0e] z-30">
            <header className="h-16 px-5 flex items-center gap-3 border-b border-zinc-800/40">
                <div className="w-8 h-8 bg-orange-500 rounded-lg flex items-center justify-center">
                    <Icon icon="lucide:orbit" className="text-white text-lg" />
                </div>

                <div>
                    <p className="text-sm font-bold tracking-tight text-white">
                        Orbit
                    </p>
                    <p className="text-xs text-zinc-500">
                        Gerenciador de tarefas
                    </p>
                </div>
            </header>

            <nav className="flex-1 px-3 py-4 overflow-y-auto custom-scrollbar">
                <section>
                    <p className="px-3 mb-2 text-[11px] font-medium text-zinc-500">
                        Tarefas
                    </p>

                    <div className="space-y-1">
                        {mainItems.map((item) => (
                            <NavItem
                                key={item.label}
                                item={item}
                                active={active === item.label}
                            />
                        ))}
                    </div>
                </section>

                <section className="mt-6 pt-5 border-t border-zinc-800/50">
                    <div className="flex items-center justify-between px-3 mb-2">
                        <p className="text-[11px] font-medium text-zinc-500">
                            Projetos
                        </p>

                        <button
                            type="button"
                            aria-label="Criar projeto"
                            className="w-6 h-6 rounded-md flex items-center justify-center text-zinc-500 hover:text-orange-500 hover:bg-zinc-900 transition"
                        >
                            <Icon icon="lucide:plus" />
                        </button>
                    </div>

                    <ul className="space-y-1">
                        {projects.map((project) => (
                            <li key={project.label}>
                                <a
                                    href={project.href}
                                    className="flex items-center gap-3 px-3 py-2 rounded-lg text-sm text-zinc-400 hover:text-white hover:bg-zinc-900 transition"
                                >
                                    <span
                                        className={[
                                            "w-2 h-2 rounded-full shrink-0",
                                            project.color,
                                        ].join(" ")}
                                    />

                                    <span className="truncate">
                                        {project.label}
                                    </span>
                                </a>
                            </li>
                        ))}
                    </ul>
                </section>
            </nav>

            <footer className="p-3 border-t border-zinc-800/50">
                <a
                    className="flex items-center gap-3 w-full p-2 rounded-xl hover:bg-zinc-900 transition text-left"
                    href={route("profile.edit")}
                >
                    <img
                        src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${user.name}`}
                        alt={user.name}
                        className="w-8 h-8 rounded-full bg-zinc-800"
                    />

                    <div className="min-w-0">
                        <p className="text-sm font-medium text-white truncate">
                            {user.name}
                        </p>
                        <p className="text-xs text-zinc-500">
                            Ver perfil e ajustes
                        </p>
                    </div>

                    <Icon
                        icon="lucide:settings"
                        className="ml-auto text-zinc-500 text-lg"
                    />
                </a>
            </footer>
        </aside>
    );
}
