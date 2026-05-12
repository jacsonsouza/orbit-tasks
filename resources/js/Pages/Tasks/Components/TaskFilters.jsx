import { Icon } from "@iconify/react";

const filters = [
    { value: "all", label: "Tudo" },
    { value: "pending", label: "Pendentes" },
    { value: "completed", label: "Concluídas" },
];

export default function TaskFilters({
    currentFilter,
    onChangeFilter,
    allVisibleTasksSelected,
    onToggleSelectAll,
}) {
    return (
        <div className="sticky top-0 z-10 mb-6 py-4 bg-[#09090b]/95 backdrop-blur supports-[backdrop-filter]:bg-[#09090b]/80">
            <div className="flex items-center justify-between gap-4">
                <div className="flex items-center gap-2 rounded-2xl border border-zinc-800/80 bg-zinc-950/70 p-1">
                    {filters.map((filter) => (
                        <button
                            key={filter.value}
                            type="button"
                            onClick={() => onChangeFilter(filter.value)}
                            className={[
                                "px-4 py-2 rounded-xl text-xs font-semibold transition-all",
                                currentFilter === filter.value
                                    ? "bg-zinc-800 text-white shadow-sm"
                                    : "text-zinc-500 hover:text-zinc-200 hover:bg-zinc-900",
                            ].join(" ")}
                        >
                            {filter.label}
                        </button>
                    ))}
                </div>

                <div className="flex items-center gap-3">
                    <button
                        type="button"
                        onClick={onToggleSelectAll}
                        className="flex items-center gap-2 rounded-xl border border-zinc-800/80 bg-zinc-950/70 px-3 py-2 text-xs font-medium text-zinc-400 hover:text-orange-400 hover:border-orange-500/30 hover:bg-orange-500/10 transition-all"
                    >
                        <Icon
                            icon={
                                allVisibleTasksSelected
                                    ? "lucide:check-check"
                                    : "lucide:list-checks"
                            }
                            className="text-sm"
                        />

                        {allVisibleTasksSelected
                            ? "Limpar seleção"
                            : "Selecionar todas"}
                    </button>

                    <button
                        type="button"
                        className="flex items-center gap-2 rounded-xl border border-zinc-800/80 bg-zinc-950/70 px-3 py-2 text-xs font-medium text-zinc-400 hover:text-orange-400 hover:border-orange-500/30 hover:bg-orange-500/10 transition-all"
                    >
                        <Icon
                            icon="lucide:sliders-horizontal"
                            className="text-sm"
                        />
                        Filtros
                    </button>
                </div>
            </div>
        </div>
    );
}
