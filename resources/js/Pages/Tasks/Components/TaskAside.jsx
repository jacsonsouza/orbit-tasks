import RichEditor from "@/Components/UI/RichEditor/RichEditor";
import TaskPriority from "@/Enums/TaskPriority";
import TaskStatus from "@/Enums/TaskStatus";
import { Icon } from "@iconify/react";
import { router } from "@inertiajs/react";
import { useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";

export default function TaskAside({ task, onClose }) {
    const { t } = useTranslation();

    const [data, setData] = useState({
        title: task.title ?? "",
        description: task.description ?? "",
        status: task.status ?? "pending",
        priority: task.priority ?? "medium",
        due_date: task.due_date ?? "",
    });

    const [isSaving, setIsSaving] = useState(false);
    const [wasSaved, setWasSaved] = useState(false);

    const firstRender = useRef(true);

    useEffect(() => {
        setData({
            title: task.title ?? "",
            description: task.description ?? "",
            status: task.status ?? "pending",
            priority: task.priority ?? "medium",
            due_date: task.due_date ?? "",
        });

        firstRender.current = true;
        setWasSaved(false);
    }, [task.id]);

    useEffect(() => {
        if (firstRender.current) {
            firstRender.current = false;
            return;
        }

        const timeout = setTimeout(() => {
            setIsSaving(true);
            setWasSaved(false);

            router.patch(route("tasks.update", task.id), data, {
                preserveScroll: true,
                preserveState: true,
                only: ["tasks"],
                onSuccess: () => {
                    setWasSaved(true);
                },
                onFinish: () => {
                    setIsSaving(false);
                },
            });
        }, 700);

        return () => clearTimeout(timeout);
    }, [data, task.id]);

    function updateField(field, value) {
        setData((current) => ({
            ...current,
            [field]: value,
        }));
    }

    return (
        <aside className="w-96 shrink-0 border-l border-orbit-border flex flex-col bg-orbit-dark">
            <div className="h-16 px-6 border-b border-zinc-800 flex items-center justify-between">
                <div>
                    <h2 className="text-sm font-semibold">
                        Detalhes da tarefa
                    </h2>

                    <p className="text-[11px] text-zinc-500 mt-0.5">
                        {isSaving && "Salvando..."}
                        {!isSaving && wasSaved && "Salvo automaticamente"}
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
                        value={data.title}
                        onChange={(e) => updateField("title", e.target.value)}
                        className="w-full bg-transparent border-none p-0 text-xl font-bold text-zinc-100 placeholder:text-zinc-600 focus:outline-none focus:ring-0"
                    />
                </div>

                <div>
                    <p className="text-[10px] uppercase font-bold text-zinc-500 tracking-widest mb-4">
                        Status e Prioridade
                    </p>

                    <div className="space-y-4">
                        <div>
                            <label className="block text-sm text-zinc-400 mb-2">
                                Status
                            </label>

                            <select
                                value={data.status}
                                onChange={(e) =>
                                    updateField("status", e.target.value)
                                }
                                className="w-full bg-zinc-900 border border-zinc-800 rounded-xl px-3 py-2 text-sm text-orbit-light focus:outline-none focus:border-orange-500"
                            >
                                {Object.entries(TaskStatus).map(
                                    ([key, value]) => (
                                        <option key={key} value={value}>
                                            {t(`tasks.status.${value}`)}
                                        </option>
                                    ),
                                )}
                            </select>
                        </div>

                        <div>
                            <label className="block text-sm text-zinc-400 mb-2">
                                Prioridade
                            </label>

                            <select
                                value={data.priority}
                                onChange={(e) =>
                                    updateField("priority", e.target.value)
                                }
                                className="w-full bg-zinc-900 border border-zinc-800 rounded-xl px-3 py-2 text-sm text-orbit-light focus:outline-none focus:border-orange-500"
                            >
                                {Object.entries(TaskPriority).map(
                                    ([key, value]) => (
                                        <option key={key} value={value}>
                                            {t(`tasks.priority.${value}`)}
                                        </option>
                                    ),
                                )}
                            </select>
                        </div>
                    </div>
                </div>

                <div>
                    <p className="text-[10px] uppercase font-bold text-zinc-500 tracking-widest mb-4">
                        Datas
                    </p>

                    <input
                        type="datetime-local"
                        value={
                            data.due_date
                                ? new Date(data.due_date)
                                      .toLocaleString("sv")
                                      .replace(" ", "T")
                                      .slice(0, 16)
                                : ""
                        }
                        onChange={(e) =>
                            updateField("due_date", e.target.value)
                        }
                        className="w-full bg-zinc-900 border border-zinc-800 rounded-xl px-3 py-2 text-sm text-orbit-light focus:outline-none focus:border-orange-500"
                    />
                </div>

                <div>
                    <p className="text-[10px] uppercase font-bold text-zinc-500 tracking-widest mb-4">
                        Descrição
                    </p>

                    <RichEditor
                        value={data.description}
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
                    Arquivar Tarefa
                </button>
            </div>
        </aside>
    );
}
