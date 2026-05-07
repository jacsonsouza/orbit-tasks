import RichEditor from "@/Components/UI/RichEditor/RichEditor";
import { Icon } from "@iconify/react";
import { useForm } from "@inertiajs/react";

export default function TaskForm({ task = null }) {
    const isEditing = Boolean(task);

    const form = useForm({
        title: task?.title ?? "",
        description: task?.description ?? "",
        status: task?.status ?? "pending",
        priority: task?.priority ?? "medium",
        due_date: task?.due_date ?? "",
    });

    function submit(e) {
        e.preventDefault();

        if (isEditing) {
            form.put(route("tasks.update", task.id));
            return;
        }

        form.post(route("tasks.store"), {
            onSuccess: () => {
                form.reset();
                window.scrollTo({ top: 0, behavior: "smooth" });
            },
        });
    }

    return (
        <form onSubmit={submit} className="space-y-10">
            <div className="space-y-2">
                <label className="text-[11px] font-bold tracking-[0.15em] text-zinc-500 uppercase">
                    Título
                </label>

                <input
                    className="input-orbit text-md"
                    value={form.data.title}
                    onChange={(e) => form.setData("title", e.target.value)}
                    placeholder="Ex: Revisar protótipo v2"
                />

                {form.errors.title && (
                    <p className="text-sm text-red-500">{form.errors.title}</p>
                )}
            </div>

            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                <div className="space-y-2">
                    <label className="text-[11px] font-bold tracking-[0.15em] text-zinc-500 uppercase">
                        Prazo
                    </label>

                    <input
                        type="datetime-local"
                        className="input-orbit text-md"
                        value={form.data.due_date}
                        onChange={(e) =>
                            form.setData("due_date", e.target.value)
                        }
                    />

                    {form.errors.due_date && (
                        <p className="text-sm text-red-500">
                            {form.errors.due_date}
                        </p>
                    )}
                </div>

                <div className="space-y-2">
                    <label className="text-[11px] font-bold tracking-[0.15em] text-zinc-500 uppercase">
                        Prioridade
                    </label>

                    <select
                        className="input-orbit bg-size-[1.25rem] bg-position-[right_1rem_center] appearance-none bg-[url('https://api.iconify.design/lucide:chevron-down.svg?color=%2371717a')] bg-no-repeat"
                        value={form.data.priority}
                        onChange={(e) =>
                            form.setData("priority", e.target.value)
                        }
                    >
                        <option value="low">Baixa</option>
                        <option value="medium">Média</option>
                        <option value="high">Alta</option>
                    </select>

                    {form.errors.priority && (
                        <p className="text-sm text-red-500">
                            {form.errors.priority}
                        </p>
                    )}
                </div>
            </div>

            <div className="space-y-2">
                <label className="text-[11px] font-bold tracking-[0.15em] text-zinc-500 uppercase">
                    Descrição
                </label>

                <RichEditor
                    value={form.data.description}
                    onChange={(content) => form.setData("description", content)}
                />

                {form.errors.description && (
                    <p className="text-sm text-red-500">
                        {form.errors.description}
                    </p>
                )}
            </div>

            <div className="flex items-center justify-end gap-3 border-t border-zinc-800/50 pt-6">
                <button
                    type="button"
                    className="rounded-xl px-5 py-3 text-sm font-bold text-zinc-500 transition-all hover:bg-white/5 hover:text-white"
                >
                    Descartar
                </button>

                <button
                    type="submit"
                    className="btn-primary min-w-45"
                    disabled={form.processing}
                >
                    {isEditing ? "Salvar alterações" : "Criar tarefa"}
                    <Icon icon="lucide:plus" />
                </button>
            </div>
        </form>
    );
}
