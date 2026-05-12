import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";
import { Head, usePage } from "@inertiajs/react";
import DashboardCard from "./Components/DashboardCard";
import { Icon } from "@iconify/react";

export default function Dashboard() {
    const user = usePage().props.auth.user;
    const tasks = usePage().props.tasks.data;

    const totalTasks = tasks.length;
    const completedTasks = tasks.filter((task) => task.completed_at).length;
    const pendingTasks = tasks.filter((task) => !task.completed_at).length;
    const highPriorityTasks = tasks.filter((task) => task.priority === "high");

    const completionRate =
        totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0;

    return (
        <AuthenticatedLayout>
            <Head title="Dashboard" />

            <div className="flex-1 overflow-y-auto px-8 py-8">
                <div className="mb-8">
                    <p className="mb-2 text-sm font-medium text-orange-400">
                        Dashboard
                    </p>

                    <h1 className="text-3xl font-bold tracking-tight">
                        Bom dia, {user.name}!
                    </h1>

                    <p className="mt-2 text-sm text-zinc-500">
                        Aqui está um resumo das suas tarefas e prioridades.
                    </p>
                </div>

                <div className="grid grid-cols-4 gap-4 mb-8">
                    <DashboardCard
                        icon="lucide:list-todo"
                        label="Total de tarefas"
                        value={totalTasks}
                    />

                    <DashboardCard
                        icon="lucide:clock"
                        label="Pendentes"
                        value={pendingTasks}
                    />

                    <DashboardCard
                        icon="lucide:check-circle-2"
                        label="Concluídas"
                        value={completedTasks}
                    />

                    <DashboardCard
                        icon="lucide:flame"
                        label="Prioridade alta"
                        value={highPriorityTasks.length}
                        highlight
                    />
                </div>

                <div className="grid grid-cols-[1.4fr_0.8fr] gap-6">
                    <section className="rounded-2xl border border-zinc-800 bg-zinc-900/40 p-5">
                        <div className="mb-5 flex items-center justify-between">
                            <div>
                                <h2 className="font-semibold">
                                    Prioridades de hoje
                                </h2>

                                <p className="text-sm text-zinc-500">
                                    Tarefas que merecem sua atenção primeiro.
                                </p>
                            </div>

                            <a
                                href={route("tasks.index")}
                                className="text-xs font-medium text-orange-400 hover:text-orange-300"
                            >
                                Ver todas
                            </a>
                        </div>

                        <div className="space-y-3">
                            {highPriorityTasks.slice(0, 5).map((task) => (
                                <div
                                    key={task.id}
                                    className="flex items-center justify-between rounded-xl border border-zinc-800 bg-zinc-950/50 px-4 py-3"
                                >
                                    <div>
                                        <p className="text-sm font-medium text-zinc-100">
                                            {task.title}
                                        </p>

                                        {task.due_date_formatted && (
                                            <p className="mt-1 text-xs text-zinc-500">
                                                Vence em{" "}
                                                {task.due_date_formatted}
                                            </p>
                                        )}
                                    </div>

                                    <span className="rounded-full bg-red-500/10 px-2 py-1 text-[10px] font-bold uppercase text-red-400">
                                        Alta
                                    </span>
                                </div>
                            ))}
                        </div>
                    </section>

                    <aside className="space-y-6">
                        <section className="rounded-2xl border border-zinc-800 bg-zinc-900/40 p-5">
                            <h2 className="mb-1 font-semibold">
                                Progresso geral
                            </h2>

                            <p className="mb-5 text-sm text-zinc-500">
                                Você concluiu {completionRate}% das tarefas.
                            </p>

                            <div className="mb-3 flex items-end justify-between">
                                <span className="text-4xl font-bold text-white">
                                    {completionRate}%
                                </span>

                                <span className="text-xs text-zinc-500">
                                    {completedTasks}/{totalTasks}
                                </span>
                            </div>

                            <div className="h-2 rounded-full bg-zinc-800">
                                <div
                                    className="h-full rounded-full bg-orange-500"
                                    style={{ width: `${completionRate}%` }}
                                />
                            </div>
                        </section>

                        <section className="rounded-2xl border border-zinc-800 bg-zinc-900/40 p-5">
                            <h2 className="mb-4 font-semibold">
                                Atalhos rápidos
                            </h2>

                            <div className="grid gap-3">
                                <a
                                    href={route("tasks.index")}
                                    className="flex items-center justify-between rounded-xl border border-zinc-800 bg-zinc-950/50 px-4 py-3 text-sm text-zinc-300 hover:border-orange-500/30 hover:text-orange-400 transition-all"
                                >
                                    Gerenciar tarefas
                                    <Icon icon="lucide:arrow-right" />
                                </a>

                                <button className="flex items-center justify-between rounded-xl border border-zinc-800 bg-zinc-950/50 px-4 py-3 text-sm text-zinc-300 hover:border-orange-500/30 hover:text-orange-400 transition-all">
                                    Nova tarefa rápida
                                    <Icon icon="lucide:plus" />
                                </button>
                            </div>
                        </section>
                    </aside>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
