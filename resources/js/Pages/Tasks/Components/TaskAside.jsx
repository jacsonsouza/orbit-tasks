import RichEditor from "@/Components/UI/RichEditor/RichEditor";
import Select from "@/Components/UI/Select";
import TaskPriority from "@/Enums/TaskPriority";
import TaskStatus from "@/Enums/TaskStatus";
import useScopedT from "@/hooks/useScopedT";
import { Icon } from "@iconify/react";
import { useForm } from "@inertiajs/react";
import { useEffect, useRef } from "react";

function initialTaskData(task) {
    return {
        title: task.title ?? "",
        description: task.description ?? "",
        status: task.status ?? TaskStatus.Pending,
        priority: task.priority ?? TaskPriority.Medium,
        due_date: task.due_date?.slice(0, 16) ?? "",
    };
}

export default function TaskAside({ task, onClose }) {
    const t = useScopedT("pages.tasks.components.task_aside");
    const firstRender = useRef(true);

    const form = useForm(initialTaskData(task));

    useEffect(() => {
        form.setData(initialTaskData(task));
        firstRender.current = true;
    }, [task.id]);

    useEffect(() => {
        if (firstRender.current) {
            firstRender.current = false;
            return;
        }

        const timeout = setTimeout(() => {
            form.patch(route("tasks.update", task.id), {
                preserveScroll: true,
                preserveState: true,
                only: ["tasks"],
            });
        }, 700);

        return () => clearTimeout(timeout);
    }, [form.data, task.id]);

    function updateField(field, value) {
        form.setData(field, value);
    }

    return (
        <aside className="w-96 shrink-0 border-l border-orbit-border flex flex-col bg-orbit-dark">
            <div className="h-16 px-6 border-b border-zinc-800 flex items-center justify-between">
                <div>
                    <h2 className="text-sm font-semibold">{t(".title")}</h2>

                    <p className="text-[11px] text-zinc-500 mt-0.5">
                        {form.processing && t(".saving")}
                        {!form.processing &&
                            form.recentlySuccessful &&
                            t(".autosave")}
                    </p>
                </div>

                <button
                    type="button"
                    onClick={onClose}
                    className="text-zinc-500 hover:text-zinc-100 transition-colors"
                >
                    <Icon icon="lucide:x" className="text-xl" />
                </button>
            </div>

            <div className="flex-1 overflow-y-auto scroll-hidden p-6 space-y-6">
                <div>
                    <input
                        type="text"
                        value={form.data.title}
                        onChange={(e) => updateField("title", e.target.value)}
                        className="w-full bg-transparent border-none p-0 text-xl font-bold text-zinc-100 placeholder:text-zinc-600 focus:outline-none focus:ring-0"
                    />
                </div>

                <div>
                    <p className="text-[10px] uppercase font-bold text-zinc-500 tracking-widest mb-4">
                        {t(".sections.status_priority")}
                    </p>

                    <div className="space-y-4">
                        <Select
                            value={form.data.status}
                            onChange={(e) =>
                                updateField("status", e.target.value)
                            }
                            label={t(".fields.status")}
                            options={Object.values(TaskStatus)}
                            translationKey="tasks.status"
                        />

                        <Select
                            value={form.data.priority}
                            onChange={(e) =>
                                updateField("priority", e.target.value)
                            }
                            label={t(".fields.priority")}
                            options={Object.values(TaskPriority)}
                            translationKey="tasks.priority"
                        />
                    </div>
                </div>

                <div>
                    <p className="text-[10px] uppercase font-bold text-zinc-500 tracking-widest mb-4">
                        {t(".sections.dates")}
                    </p>

                    <input
                        type="datetime-local"
                        value={form.data.due_date}
                        onChange={(e) =>
                            updateField("due_date", e.target.value)
                        }
                        className="w-full bg-zinc-900 border border-zinc-800 rounded-xl px-3 py-2 text-sm text-orbit-light focus:outline-none focus:border-orange-500"
                    />
                </div>

                <div>
                    <p className="text-[10px] uppercase font-bold text-zinc-500 tracking-widest mb-4">
                        {t(".sections.description")}
                    </p>

                    <RichEditor
                        value={form.data.description}
                        onChange={(value) => updateField("description", value)}
                    />
                </div>
            </div>

            <div className="p-6 border-t border-zinc-800/50">
                <button
                    type="button"
                    className="w-full py-2.5 rounded-xl border border-zinc-800 text-zinc-400 hover:text-white hover:bg-zinc-900 transition-all text-xs font-semibold flex items-center justify-center gap-2"
                >
                    <Icon icon="lucide:archive" />
                    {t(".archive")}
                </button>
            </div>
        </aside>
    );
}
