import TaskQuickCreate from "./TaskQuickCreate";
import TaskSection from "./TaskSection";

export default function TaskListView({
    highPriorityTasks,
    otherTasks,
    selectedTaskIds,
    onOpenTask,
    onToggleTask,
}) {
    return (
        <div className="space-y-10">
            <TaskQuickCreate />

            <TaskSection
                title="Prioridade Alta"
                tasks={highPriorityTasks}
                important
                selectedTaskIds={selectedTaskIds}
                onOpenTask={onOpenTask}
                onToggleTask={onToggleTask}
            />

            <TaskSection
                title="Outras Tarefas"
                tasks={otherTasks}
                selectedTaskIds={selectedTaskIds}
                onOpenTask={onOpenTask}
                onToggleTask={onToggleTask}
            />
        </div>
    );
}
