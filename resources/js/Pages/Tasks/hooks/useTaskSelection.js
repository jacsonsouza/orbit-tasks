import { useCallback, useMemo, useState } from "react";

export function useTaskSelection(visibleTasks) {
    const [selectedTaskId, setSelectedTaskId] = useState(null);
    const [selectedTaskIds, setSelectedTaskIds] = useState([]);

    const selectedTask = useMemo(() => {
        return visibleTasks.find((task) => task.id === selectedTaskId) ?? null;
    }, [visibleTasks, selectedTaskId]);

    const selectedTaskIdSet = useMemo(() => {
        return new Set(selectedTaskIds);
    }, [selectedTaskIds]);

    const visibleTaskIds = useMemo(() => {
        return visibleTasks.map((task) => task.id);
    }, [visibleTasks]);

    const allVisibleTasksSelected = useMemo(() => {
        return (
            visibleTaskIds.length > 0 &&
            visibleTaskIds.every((id) => selectedTaskIdSet.has(id))
        );
    }, [visibleTaskIds, selectedTaskIdSet]);

    const toggleTask = useCallback((id) => {
        setSelectedTaskIds((prev) =>
            prev.includes(id)
                ? prev.filter((itemId) => itemId !== id)
                : [...prev, id],
        );
    }, []);

    const openTask = useCallback(
        (task) => {
            if (selectedTaskIds.length > 0) {
                toggleTask(task.id);
                return;
            }

            if (selectedTaskId && selectedTaskId == task.id) {
                closeTask();
            }

            setSelectedTaskId(task.id);
        },
        [selectedTaskIds.length, toggleTask],
    );

    const closeTask = useCallback(() => {
        setSelectedTaskId(null);
    }, []);

    const toggleSelectAllVisible = useCallback(() => {
        setSelectedTaskIds((prev) => {
            const allSelected =
                visibleTaskIds.length > 0 &&
                visibleTaskIds.every((id) => prev.includes(id));

            if (allSelected) {
                return prev.filter((id) => !visibleTaskIds.includes(id));
            }

            return Array.from(new Set([...prev, ...visibleTaskIds]));
        });
    }, [visibleTaskIds]);

    const clearSelection = useCallback(() => {
        setSelectedTaskIds([]);
    }, []);

    return {
        selectedTaskId,
        selectedTask,
        selectedTaskIds,
        selectedTaskIdSet,
        allVisibleTasksSelected,
        openTask,
        closeTask,
        toggleTask,
        toggleSelectAllVisible,
        clearSelection,
    };
}
