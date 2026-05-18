import { useState } from "react";
import { Icon } from "@iconify/react";

function toDateKey(date) {
    if (!date) return "no-date";

    return new Date(date).toISOString().slice(0, 10);
}

function formatDateLabel(dateKey) {
    if (dateKey === "no-date") return "Sem prazo";

    return new Intl.DateTimeFormat("pt-BR", {
        weekday: "long",
        day: "2-digit",
        month: "long",
    }).format(new Date(`${dateKey}T00:00:00`));
}

function isToday(dateKey) {
    const today = new Date().toISOString().slice(0, 10);
    return dateKey === today;
}

function isOverdue(dateKey) {
    if (dateKey === "no-date") return false;

    const today = new Date().toISOString().slice(0, 10);
    return dateKey < today;
}

function groupTasksByDate(tasks) {
    return tasks.reduce((groups, task) => {
        const dateKey = toDateKey(task.due_date);

        if (!groups[dateKey]) {
            groups[dateKey] = [];
        }

        groups[dateKey].push(task);

        return groups;
    }, {});
}

function sortDateKeys(dateKeys) {
    return dateKeys.sort((a, b) => {
        if (a === "no-date") return 1;
        if (b === "no-date") return -1;

        return a.localeCompare(b);
    });
}

function getMonthDays(currentDate) {
    const year = currentDate.getFullYear();
    const month = currentDate.getMonth();

    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);

    const days = [];

    const startDate = new Date(firstDay);
    const dayOfWeek = firstDay.getDay();
    const offset = dayOfWeek === 0 ? 6 : dayOfWeek - 1;

    startDate.setDate(firstDay.getDate() - offset);

    for (let i = 0; i < 42; i++) {
        const date = new Date(startDate);
        date.setDate(startDate.getDate() + i);
        days.push(date);
    }

    return days;
}

function dateToKey(date) {
    return date.toISOString().slice(0, 10);
}

function getPriorityLabel(priority) {
    const labels = {
        low: "Baixa",
        medium: "Média",
        high: "Alta",
    };

    return labels[priority] || priority;
}

function getPriorityClass(priority) {
    const classes = {
        high: "text-red-400 bg-red-500/10 border-red-500/20",
        medium: "text-yellow-400 bg-yellow-500/10 border-yellow-500/20",
        low: "text-zinc-400 bg-zinc-500/10 border-zinc-700",
    };

    return classes[priority] || "text-zinc-400 bg-zinc-500/10 border-zinc-700";
}

function TaskMonthView({ currentDate, tasks, onOpenTask }) {
    const days = getMonthDays(currentDate);
    const groupedTasks = groupTasksByDate(tasks);

    const currentMonth = currentDate.getMonth();

    return (
        <div className="rounded-xl border border-zinc-800 overflow-hidden">
            <div className="grid grid-cols-7 border-b border-zinc-800 bg-zinc-950">
                {["Seg", "Ter", "Qua", "Qui", "Sex", "Sáb", "Dom"].map(
                    (day) => (
                        <div
                            key={day}
                            className="px-3 py-2 text-xs font-medium text-zinc-500"
                        >
                            {day}
                        </div>
                    ),
                )}
            </div>

            <div className="grid grid-cols-7">
                {days.map((day) => {
                    const dateKey = dateToKey(day);
                    const tasksForDay = groupedTasks[dateKey] || [];
                    const outsideMonth = day.getMonth() !== currentMonth;
                    const today = isToday(dateKey);

                    return (
                        <div
                            key={dateKey}
                            className={[
                                "min-h-32 border-r border-b border-zinc-800 p-2",
                                outsideMonth
                                    ? "bg-zinc-950/40 text-zinc-700"
                                    : "bg-zinc-950 text-zinc-300",
                                today ? "ring-1 ring-orange-500/60" : "",
                            ].join(" ")}
                        >
                            <div className="flex items-center justify-between mb-2">
                                <span
                                    className={[
                                        "text-xs font-medium",
                                        today
                                            ? "text-orange-400"
                                            : outsideMonth
                                              ? "text-zinc-700"
                                              : "text-zinc-400",
                                    ].join(" ")}
                                >
                                    {day.getDate()}
                                </span>

                                {tasksForDay.length > 0 && (
                                    <span className="text-[10px] text-zinc-500">
                                        {tasksForDay.length}
                                    </span>
                                )}
                            </div>

                            <div className="space-y-1">
                                {tasksForDay.slice(0, 3).map((task) => (
                                    <button
                                        key={task.id}
                                        onClick={() => onOpenTask(task)}
                                        className="w-full text-left rounded-md bg-zinc-900 border border-zinc-800 px-2 py-1 text-[11px] text-zinc-300 truncate hover:bg-zinc-800 transition"
                                    >
                                        {task.title}
                                    </button>
                                ))}

                                {tasksForDay.length > 3 && (
                                    <button className="text-[11px] text-zinc-500 hover:text-zinc-300">
                                        +{tasksForDay.length - 3} tarefas
                                    </button>
                                )}
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
}

function getWeekDays(currentDate) {
    const date = new Date(currentDate);
    const day = date.getDay();
    const offset = day === 0 ? -6 : 1 - day;

    date.setDate(date.getDate() + offset);

    return Array.from({ length: 7 }, (_, index) => {
        const weekDay = new Date(date);
        weekDay.setDate(date.getDate() + index);
        return weekDay;
    });
}

function TaskWeekView({
    currentDate,
    tasks,
    onOpenTask,
    onToggleTask,
    selectedTaskIds,
}) {
    const days = getWeekDays(currentDate);
    const groupedTasks = groupTasksByDate(tasks);

    return (
        <div className="grid grid-cols-1 md:grid-cols-7 gap-3">
            {days.map((day) => {
                const dateKey = dateToKey(day);
                const tasksForDay = groupedTasks[dateKey] || [];
                const today = isToday(dateKey);

                return (
                    <section
                        key={dateKey}
                        className={[
                            "rounded-xl border p-3 min-h-80",
                            today
                                ? "border-orange-500/40 bg-orange-500/5"
                                : "border-zinc-800 bg-zinc-950",
                        ].join(" ")}
                    >
                        <div className="mb-3">
                            <p className="text-xs text-zinc-500 capitalize">
                                {new Intl.DateTimeFormat("pt-BR", {
                                    weekday: "short",
                                }).format(day)}
                            </p>

                            <h3
                                className={[
                                    "text-lg font-semibold",
                                    today ? "text-orange-400" : "text-white",
                                ].join(" ")}
                            >
                                {day.getDate()}
                            </h3>

                            <p className="text-xs text-zinc-500">
                                {tasksForDay.length} tarefa
                                {tasksForDay.length !== 1 && "s"}
                            </p>
                        </div>

                        <div className="space-y-2">
                            {tasksForDay.length === 0 && (
                                <p className="text-xs text-zinc-600">
                                    Nenhuma tarefa
                                </p>
                            )}

                            {tasksForDay.map((task) => {
                                const selected = selectedTaskIds.has(task.id);

                                return (
                                    <article
                                        key={task.id}
                                        onClick={() => onOpenTask(task)}
                                        className="cursor-pointer rounded-lg border border-zinc-800 bg-zinc-900/70 p-3 hover:bg-zinc-900 transition"
                                    >
                                        <div className="flex items-start gap-2">
                                            <input
                                                type="checkbox"
                                                checked={selected}
                                                onClick={(event) =>
                                                    event.stopPropagation()
                                                }
                                                onChange={() =>
                                                    onToggleTask(task.id)
                                                }
                                                className="mt-0.5"
                                            />

                                            <div className="min-w-0">
                                                <h4
                                                    className={[
                                                        "text-sm font-medium truncate",
                                                        selected
                                                            ? "text-zinc-500 line-through"
                                                            : "text-white",
                                                    ].join(" ")}
                                                >
                                                    {task.title}
                                                </h4>

                                                {task.priority && (
                                                    <p className="mt-1 text-[11px] text-zinc-500">
                                                        Prioridade:{" "}
                                                        {getPriorityLabel(
                                                            task.priority,
                                                        )}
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

export default function TaskCalendarView({
    tasks,
    selectedTaskIds,
    onOpenTask,
    onToggleTask,
}) {
    const [view, setView] = useState("month");
    const [currentDate, setCurrentDate] = useState(new Date());

    function goToToday() {
        setCurrentDate(new Date());
    }

    function goPrevious() {
        const nextDate = new Date(currentDate);

        if (view === "month") {
            nextDate.setMonth(nextDate.getMonth() - 1);
        } else {
            nextDate.setDate(nextDate.getDate() - 7);
        }

        setCurrentDate(nextDate);
    }

    function goNext() {
        const nextDate = new Date(currentDate);

        if (view === "month") {
            nextDate.setMonth(nextDate.getMonth() + 1);
        } else {
            nextDate.setDate(nextDate.getDate() + 7);
        }

        setCurrentDate(nextDate);
    }

    const title = new Intl.DateTimeFormat("pt-BR", {
        month: "long",
        year: "numeric",
    }).format(currentDate);

    return (
        <div className="space-y-5">
            <header className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
                <div>
                    <h1 className="text-lg font-semibold text-white">
                        Calendário
                    </h1>

                    <p className="text-sm text-zinc-500">
                        Planeje tarefas por mês, semana ou agenda.
                    </p>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                    <button
                        onClick={goToToday}
                        className="rounded-lg border border-zinc-800 px-3 py-2 text-sm text-zinc-300 hover:bg-zinc-900"
                    >
                        Hoje
                    </button>

                    <div className="flex items-center rounded-lg border border-zinc-800 overflow-hidden">
                        <button
                            onClick={goPrevious}
                            className="px-3 py-2 text-zinc-400 hover:bg-zinc-900"
                        >
                            <Icon icon="lucide:chevron-left" />
                        </button>

                        <div className="min-w-36 px-3 py-2 text-center text-sm font-medium text-white capitalize">
                            {title}
                        </div>

                        <button
                            onClick={goNext}
                            className="px-3 py-2 text-zinc-400 hover:bg-zinc-900"
                        >
                            <Icon icon="lucide:chevron-right" />
                        </button>
                    </div>

                    <div className="flex rounded-lg border border-zinc-800 overflow-hidden">
                        {[
                            ["month", "Mês"],
                            ["week", "Semana"],
                            ["agenda", "Agenda"],
                        ].map(([value, label]) => (
                            <button
                                key={value}
                                onClick={() => setView(value)}
                                className={[
                                    "px-3 py-2 text-sm transition",
                                    view === value
                                        ? "bg-orange-500 text-white"
                                        : "text-zinc-400 hover:bg-zinc-900",
                                ].join(" ")}
                            >
                                {label}
                            </button>
                        ))}
                    </div>
                </div>
            </header>

            {view === "month" && (
                <TaskMonthView
                    currentDate={currentDate}
                    tasks={tasks}
                    onOpenTask={onOpenTask}
                />
            )}

            {view === "week" && (
                <TaskWeekView
                    currentDate={currentDate}
                    tasks={tasks}
                    selectedTaskIds={selectedTaskIds}
                    onOpenTask={onOpenTask}
                    onToggleTask={onToggleTask}
                />
            )}

            {view === "agenda" && (
                <TaskCalendarAgendaView
                    tasks={tasks}
                    selectedTaskIds={selectedTaskIds}
                    onOpenTask={onOpenTask}
                    onToggleTask={onToggleTask}
                />
            )}
        </div>
    );
}
