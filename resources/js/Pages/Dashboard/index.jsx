import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";
import { Icon } from "@iconify/react";
import { Head, router, useForm, usePage } from "@inertiajs/react";
import { useEffect, useState } from "react";
import TaskAside from "./Partials/TaskAside";
import TaskSection from "./Partials/TaskSection";

export default function Dashboard() {
    const user = usePage().props.auth.user;
    const tasks = usePage().props.tasks.data;

    const [selectedTask, setSelectedTask] = useState(null);

    const highPriorityTasks = tasks.filter((task) => task.priority == "high");
    const otherTasks = tasks.filter((task) => task.priority != "high");

    const form = useForm({ title: "" });

    function submit(e) {
        e.preventDefault();

        form.post(route("tasks.store"), { onSuccess: () => form.reset() });
    }

    useEffect(() => {
        const removeEventListener = router.on("success", (event) => {
            if (selectedTask) {
                const taskExists = tasks.some((t) => t.id === selectedTask.id);
                if (!taskExists) setSelectedTask(null);
            }
        });

        return () => removeEventListener();
    }, [tasks, selectedTask]);

    return (
        <AuthenticatedLayout>
            <Head title="Dashboard" />

            <div className="flex flex-1 min-h-0">
                <section className="flex-1 flex flex-col min-w-0">
                    <div className="flex-1 overflow-y-auto px-8 scroll-hidden">
                        <div className="my-8">
                            <h1 className="text-3xl font-bold mb-1">
                                Bom dia, {user.name}!
                            </h1>

                            <p className="text-zinc-500">
                                Você tem{" "}
                                <span className="text-orbit-accent font-semibold">
                                    {tasks.length} tarefas
                                </span>{" "}
                                para concluir hoje.
                            </p>
                        </div>

                        <div className="sticky top-0 z-10 flex items-center gap-3 mb-6 py-4 bg-[#09090b]">
                            <button className="px-4 py-1.5 rounded-full border border-zinc-800 text-xs font-medium bg-zinc-900 text-white">
                                Tudo
                            </button>

                            <button className="px-4 py-1.5 rounded-full border border-transparent text-xs font-medium text-zinc-500 hover:border-zinc-800 hover:bg-zinc-900 transition-all">
                                Pendentes
                            </button>

                            <button className="px-4 py-1.5 rounded-full border border-transparent text-xs font-medium text-zinc-500 hover:border-zinc-800 hover:bg-zinc-900 transition-all">
                                Concluídas
                            </button>

                            <span className="h-4 w-px bg-zinc-800 mx-2"></span>

                            <button className="flex items-center gap-1.5 text-xs text-zinc-400 hover:text-orange-500 transition-colors">
                                <Icon icon="lucide:filter" />
                                Filtros
                            </button>
                        </div>

                        <div className="space-y-10">
                            <TaskSection
                                title="Prioridade Alta"
                                tasks={highPriorityTasks}
                                important
                                onSelectTask={setSelectedTask}
                            />

                            <TaskSection
                                title="Outras Tarefas"
                                tasks={otherTasks}
                                onSelectTask={setSelectedTask}
                            />
                        </div>
                    </div>

                    <div className="p-6 border-t border-zinc-800/50 bg-[#09090b]">
                        <form
                            onSubmit={submit}
                            className="max-w-5xl mx-auto flex items-center gap-4 bg-zinc-900 border border-zinc-800 p-3 rounded-2xl"
                        >
                            <button
                                type="button"
                                className="text-zinc-500 hover:text-orange-500 p-1 transition-colors"
                            >
                                <Icon
                                    icon="lucide:calendar"
                                    className="text-xl"
                                />
                            </button>

                            <button
                                type="button"
                                className="text-zinc-500 hover:text-orange-500 p-1 transition-colors"
                            >
                                <Icon icon="lucide:flag" className="text-xl" />
                            </button>

                            <input
                                type="text"
                                placeholder="Adicionar nova tarefa rápida... Pressione Enter"
                                className="flex-1 bg-transparent border-none focus:outline-none text-sm placeholder:text-zinc-600"
                                value={form.data.title}
                                onChange={(e) =>
                                    form.setData("title", e.target.value)
                                }
                            />

                            <button
                                type="submit"
                                className="w-8 h-8 rounded-lg bg-zinc-800 text-white flex items-center justify-center hover:bg-orange-500 transition-all group"
                                disabled={form.processing}
                            >
                                <Icon
                                    icon="lucide:arrow-up-right"
                                    className="group-hover:rotate-45 transition-transform"
                                />
                            </button>
                        </form>
                    </div>
                </section>

                {selectedTask && (
                    <TaskAside
                        key={selectedTask.id}
                        task={selectedTask}
                        onClose={() => setSelectedTask(null)}
                    />
                )}
            </div>
        </AuthenticatedLayout>
    );
}
