import { Icon } from "@iconify/react";
import { router } from "@inertiajs/react";

export default function TaskCard({ task, onSelect }) {
    return (
        <div
            onClick={onSelect}
            className="group bg-zinc-900/50 hover:bg-zinc-900 border border-zinc-800/50 hover:border-orange-500/30 p-4 rounded-xl transition-all duration-300 flex items-start gap-4 cursor-pointer"
        >
            <button
                type="button"
                onClick={(e) => {
                    e.stopPropagation();

                    // marcar task como concluída
                }}
                className="mt-1 w-5 h-5 rounded-full border-2 border-zinc-700 hover:border-orange-500 flex items-center justify-center transition-all group-hover:bg-orange-500/10"
            >
                <Icon
                    icon="lucide:check"
                    className="text-xs transition-colors text-transparent group-hover:text-orange-500"
                />
            </button>

            <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between gap-4 mb-4">
                    <h4 className="truncate">{task.title}</h4>

                    <span className="text-xs text-zinc-500 flex items-center gap-1 shrink-0">
                        <Icon icon="lucide:calendar" className="text-red-400" />
                        {task.due_date_formatted ?? ""}
                    </span>
                </div>

                <div className="flex items-center justify-between gap-3">
                    <span className="flex items-center gap-1.5 px-2 py-0.5 rounded bg-zinc-800 text-[10px] text-zinc-300">
                        <Icon icon="lucide:tag" className="text-orbit-accent" />
                        Trabalho
                    </span>

                    <button
                        className="p-1.5 text-zinc-500 opacity-0 group-hover:opacity-100 hover:text-red-400 hover:bg-red-500/10 rounded-lg transition-all"
                        onClick={(e) => {
                            e.stopPropagation();
                            router.delete(route("tasks.destroy", task.id));
                        }}
                    >
                        <Icon icon="lucide:trash-2" />
                    </button>
                </div>
            </div>
        </div>
    );
}
