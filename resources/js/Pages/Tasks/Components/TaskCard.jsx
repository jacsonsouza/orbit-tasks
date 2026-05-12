import { Icon } from "@iconify/react";
import { router } from "@inertiajs/react";

export default function TaskCard({ task, selected, onOpen, onToggle }) {
    const completed = Boolean(task.completed_at);
    const isHighPriority = task.priority === "high";

    function deleteTask(e) {
        e.stopPropagation();

        router.delete(route("tasks.destroy", task.id), {
            preserveScroll: true,
        });
    }

    return (
        <article
            onClick={onOpen}
            className={[
                "group relative overflow-hidden rounded-2xl border p-4 transition-all duration-300 cursor-pointer",
                "flex items-start gap-4",
                selected
                    ? "border-orange-500/40 bg-orange-500/10 shadow-[0_0_30px_-18px_rgba(249,115,22,0.8)]"
                    : "border-zinc-800/70 bg-zinc-900/40 hover:border-orange-500/25 hover:bg-zinc-900/70",
                completed ? "opacity-70" : "",
            ].join(" ")}
        >
            {isHighPriority && !completed && (
                <span className="absolute left-0 top-0 h-full w-1 bg-red-500/70" />
            )}

            <button
                type="button"
                aria-pressed={selected}
                aria-label={selected ? "Remover seleção" : "Selecionar tarefa"}
                onClick={(e) => {
                    e.stopPropagation();
                    onToggle();
                }}
                className={[
                    "mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-lg border transition-all",
                    selected
                        ? "border-orange-500 bg-orange-500 text-white"
                        : "border-zinc-700 bg-zinc-950 text-transparent hover:border-orange-500 hover:bg-orange-500/10",
                ].join(" ")}
            >
                <Icon icon="lucide:check" className="text-sm" />
            </button>

            <div className="min-w-0 flex-1">
                <div className="mb-3 flex items-start justify-between gap-4">
                    <div className="min-w-0">
                        <h4
                            className={[
                                "truncate text-sm font-semibold",
                                completed
                                    ? "text-zinc-500 line-through"
                                    : "text-zinc-100",
                            ].join(" ")}
                        >
                            {task.title}
                        </h4>
                    </div>

                    <button
                        type="button"
                        onClick={deleteTask}
                        aria-label="Excluir tarefa"
                        className="shrink-0 rounded-lg p-1.5 text-zinc-600 opacity-0 transition-all hover:bg-red-500/10 hover:text-red-400 group-hover:opacity-100"
                    >
                        <Icon icon="lucide:trash-2" />
                    </button>
                </div>

                <div className="flex items-center justify-between gap-3">
                    <div className="flex min-w-0 items-center gap-2">
                        <TaskMeta icon="lucide:tag" label="Trabalho" />

                        {task.due_date_formatted && (
                            <TaskMeta
                                icon="lucide:calendar"
                                label={task.due_date_formatted}
                                tone="danger"
                            />
                        )}
                    </div>

                    <div className="flex shrink-0 items-center gap-2">
                        {completed && <Badge tone="success">Concluída</Badge>}

                        {isHighPriority && !completed && (
                            <Badge tone="danger">Alta</Badge>
                        )}
                    </div>
                </div>
            </div>
        </article>
    );
}

function TaskMeta({ icon, label, tone = "default" }) {
    return (
        <span
            className={[
                "flex min-w-0 items-center gap-1.5 rounded-lg px-2 py-1 text-[11px]",
                tone === "danger"
                    ? "bg-red-500/10 text-red-300"
                    : "bg-zinc-800/70 text-zinc-400",
            ].join(" ")}
        >
            <Icon icon={icon} className="shrink-0 text-xs" />
            <span className="truncate">{label}</span>
        </span>
    );
}

function Badge({ children, tone = "default" }) {
    const tones = {
        default: "bg-zinc-800 text-zinc-400 border-zinc-700",
        success: "bg-green-500/10 text-green-400 border-green-500/20",
        danger: "bg-red-500/10 text-red-400 border-red-500/20",
    };

    return (
        <span
            className={[
                "rounded-full border px-2 py-0.5 text-[10px] font-bold uppercase",
                tones[tone],
            ].join(" ")}
        >
            {children}
        </span>
    );
}
