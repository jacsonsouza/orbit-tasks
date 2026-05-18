import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";
import { Head, usePage } from "@inertiajs/react";
import { useState } from "react";

import BulkActionBar from "./Components/BulkActionBar";
import TaskAside from "./Components/TaskAside";
import TaskFilters from "./Components/TaskFilters";
import TaskViewSwitcher from "./Components/TaskViewSwitcher";

import TaskListView from "./Components/TaskListView";
import TaskKanbanView from "./Components/TaskKanbanView";
import TaskCalendarView from "./Components/TaskCalendarView";

import { useTaskFilters } from "./hooks/useTaskFilters";
import { useTaskSelection } from "./hooks/useTaskSelection";

export default function Index() {
    const tasks = usePage().props.tasks.data;
    const [viewMode, setViewMode] = useState("list");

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
                        <div className="my-8 flex items-start justify-between gap-6">
                            <div>
                                <h1 className="text-3xl font-bold mb-1">
                                    Tarefas
                                </h1>

                                <p className="text-zinc-500">
                                    Gerencie suas tarefas, prioridades e prazos.
                                </p>
                            </div>

                            <TaskViewSwitcher
                                value={viewMode}
                                onChange={setViewMode}
                            />
                        </div>

                        <TaskFilters
                            currentFilter={currentFilter}
                            onChangeFilter={setCurrentFilter}
                            allVisibleTasksSelected={allVisibleTasksSelected}
                            onToggleSelectAll={toggleSelectAllVisible}
                        />

                        {viewMode === "list" && (
                            <TaskListView
                                highPriorityTasks={highPriorityTasks}
                                otherTasks={otherTasks}
                                selectedTaskIds={selectedTaskIdSet}
                                onOpenTask={openTask}
                                onToggleTask={toggleTask}
                            />
                        )}

                        {viewMode === "kanban" && (
                            <TaskKanbanView
                                tasks={filteredTasks}
                                selectedTaskIds={selectedTaskIdSet}
                                onOpenTask={openTask}
                                onToggleTask={toggleTask}
                            />
                        )}

                        {viewMode === "calendar" && (
                            <TaskCalendarView
                                tasks={filteredTasks}
                                selectedTaskIds={selectedTaskIdSet}
                                onOpenTask={openTask}
                                onToggleTask={toggleTask}
                            />
                        )}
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
