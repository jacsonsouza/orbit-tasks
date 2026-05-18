import { Icon } from "@iconify/react";

export default function TaskKanbanView({
    tasks,
    selectedTaskIds,
    onOpenTask,
    onToggleTask,
}) {
    const columns = [
        {
            id: "todo",
            title: "A fazer",
        },
        {
            id: "in_progress",
            title: "Em andamento",
        },
        {
            id: "done",
            title: "Concluídas",
        },
    ];

    return (
        <div className="grid grid-cols-1 xl:grid-cols-3 gap-4">
            {columns.map((column) => {
                const columnTasks = tasks.filter(
                    (task) => task.status === column.id,
                );

                return (
                    <section
                        key={column.id}
                        className="bg-zinc-950/60 border border-zinc-800 rounded-xl min-h-[420px]"
                    >
                        <header className="flex items-center justify-between px-4 py-3 border-b border-zinc-800">
                            <div>
                                <h2 className="text-sm font-semibold text-white">
                                    {column.title}
                                </h2>

                                <p className="text-xs text-zinc-500">
                                    {columnTasks.length} tarefa
                                    {columnTasks.length !== 1 && "s"}
                                </p>
                            </div>

                            <button className="text-zinc-500 hover:text-orange-500 transition">
                                <Icon icon="lucide:plus" />
                            </button>
                        </header>

                        <div className="p-3 space-y-3">
                            {columnTasks.length === 0 && (
                                <div className="border border-dashed border-zinc-800 rounded-lg p-4 text-sm text-zinc-500 text-center">
                                    Nenhuma tarefa aqui.
                                </div>
                            )}

                            {columnTasks.map((task) => {
                                const selected = selectedTaskIds.has(task.id);

                                return (
                                    <article
                                        key={task.id}
                                        onClick={() => onOpenTask(task)}
                                        className={[
                                            "cursor-pointer rounded-lg border p-3 transition",
                                            selected
                                                ? "border-orange-500 bg-orange-500/10"
                                                : "border-zinc-800 bg-zinc-900/70 hover:bg-zinc-900",
                                        ].join(" ")}
                                    >
                                        <div className="flex items-start gap-3">
                                            <input
                                                type="checkbox"
                                                checked={selected}
                                                onClick={(event) =>
                                                    event.stopPropagation()
                                                }
                                                onChange={() =>
                                                    onToggleTask(task.id)
                                                }
                                                className="mt-1"
                                            />

                                            <div className="min-w-0">
                                                <h3 className="text-sm font-medium text-white truncate">
                                                    {task.title}
                                                </h3>

                                                {task.description && (
                                                    <p className="text-xs text-zinc-500 mt-1 line-clamp-2">
                                                        {task.description}
                                                    </p>
                                                )}

                                                {task.due_date && (
                                                    <p className="text-xs text-zinc-500 mt-3 flex items-center gap-1">
                                                        <Icon icon="lucide:calendar" />
                                                        {task.due_date}
                                                    </p>
                                                )}
                                            </div>
                                        </div>
                                    </article>
                                );
                            })}
                        </div>
                    </section>
                );
            })}
        </div>
    );
}
