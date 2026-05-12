import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";
import { Head, usePage } from "@inertiajs/react";
import BulkActionBar from "./Components/BulkActionBar";
import TaskAside from "./Components/TaskAside";
import TaskFilters from "./Components/TaskFilters";
import TaskQuickCreate from "./Components/TaskQuickCreate";
import TaskSection from "./Components/TaskSection";
import { useTaskFilters } from "./hooks/useTaskFilters";
import { useTaskSelection } from "./hooks/useTaskSelection";

export default function Index() {
    const tasks = usePage().props.tasks.data;

    const {
        filteredTasks,
        highPriorityTasks,
        otherTasks,
        currentFilter,
        setCurrentFilter,
    } = useTaskFilters(tasks);

    const {
        selectedTaskIds,
        selectedTaskIdSet,
        selectedTask,
        openTask,
        closeTask,
        toggleTask,
        toggleSelectAllVisible,
        allVisibleTasksSelected,
        clearSelection,
    } = useTaskSelection(filteredTasks);

    return (
        <AuthenticatedLayout>
            <Head title="Tarefas" />

            <div className="flex flex-1 min-h-0">
                <section className="flex-1 flex flex-col min-w-0">
                    <div className="flex-1 overflow-y-auto px-8 scroll-hidden">
                        <div className="my-8">
                            <h1 className="text-3xl font-bold mb-1">Tarefas</h1>

                            <p className="text-zinc-500">
                                Gerencie suas tarefas, prioridades e prazos.
                            </p>
                        </div>

                        <TaskFilters
                            currentFilter={currentFilter}
                            onChangeFilter={setCurrentFilter}
                            allVisibleTasksSelected={allVisibleTasksSelected}
                            onToggleSelectAll={toggleSelectAllVisible}
                        />

                        <div className="space-y-10">
                            <TaskQuickCreate />

                            <TaskSection
                                title="Prioridade Alta"
                                tasks={highPriorityTasks}
                                important
                                selectedTaskIds={selectedTaskIdSet}
                                onOpenTask={openTask}
                                onToggleTask={toggleTask}
                            />

                            <TaskSection
                                title="Outras Tarefas"
                                tasks={otherTasks}
                                selectedTaskIds={selectedTaskIdSet}
                                onOpenTask={openTask}
                                onToggleTask={toggleTask}
                            />
                        </div>
                    </div>
                </section>

                {selectedTask && (
                    <TaskAside
                        key={selectedTask.id}
                        task={selectedTask}
                        onClose={closeTask}
                    />
                )}

                {selectedTaskIds.length > 0 && (
                    <BulkActionBar
                        selectedTaskIds={selectedTaskIds}
                        onClearSelection={clearSelection}
                    />
                )}
            </div>
        </AuthenticatedLayout>
    );
}
