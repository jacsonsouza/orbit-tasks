import { useMemo } from "react";

export function useDashboardMetrics(tasks) {
    return useMemo(() => {
        const total = tasks.length;

        const completedTasks = tasks.filter((task) => task.completed_at);
        const pendingTasks = tasks.filter((task) => !task.completed_at);
        const highPriorityTasks = tasks.filter(
            (task) => task.priority === "high",
        );

        const completionRate =
            total > 0 ? Math.round((completedTasks.length / total) * 100) : 0;

        return {
            total,
            completed: completedTasks.length,
            pending: pendingTasks.length,
            highPriority: highPriorityTasks.length,
            highPriorityTasks,
            completionRate,
        };
    }, [tasks]);
}
