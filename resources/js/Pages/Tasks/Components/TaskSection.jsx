import TaskCard from "./TaskCard";

export default function TaskSection({
    title,
    tasks,
    important = false,
    selectedTaskIds,
    onOpenTask,
    onToggleTask,
}) {
    if (tasks.length === 0) {
        return null;
    }

    return (
        <section>
            <div className="flex items-center gap-3 mb-4">
                <h3 className="text-sm font-bold uppercase tracking-wider text-zinc-500">
                    {title}
                </h3>

                {important && (
                    <span className="px-2 py-0.5 rounded text-[10px] bg-red-500/10 text-red-500 font-bold border border-red-500/20">
                        Importante
                    </span>
                )}
            </div>

            <div className="grid gap-3">
                {tasks.map((task) => (
                    <TaskCard
                        key={task.id}
                        task={task}
                        selected={selectedTaskIds.has(task.id)}
                        onOpen={() => onOpenTask(task)}
                        onToggle={() => onToggleTask(task.id)}
                    />
                ))}
            </div>
        </section>
    );
}
