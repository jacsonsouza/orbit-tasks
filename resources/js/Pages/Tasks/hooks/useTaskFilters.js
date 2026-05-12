import { useMemo, useState } from "react";

export function useTaskFilters(tasks) {
    const [currentFilter, setCurrentFilter] = useState("all");

    const filteredTasks = useMemo(() => {
        if (currentFilter === "pending") {
            return tasks.filter((task) => !task.completed_at);
        }

        if (currentFilter === "completed") {
            return tasks.filter((task) => task.completed_at);
        }

        return tasks;
    }, [tasks, currentFilter]);

    const highPriorityTasks = useMemo(() => {
        return filteredTasks.filter((task) => task.priority === "high");
    }, [filteredTasks]);

    const otherTasks = useMemo(() => {
        return filteredTasks.filter((task) => task.priority !== "high");
    }, [filteredTasks]);

    return {
        currentFilter,
        setCurrentFilter,
        filteredTasks,
        highPriorityTasks,
        otherTasks,
    };
}
