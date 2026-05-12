import { Icon } from "@iconify/react";
import { useForm } from "@inertiajs/react";
import { useRef, useState } from "react";

export default function TaskQuickCreate() {
    const [isCreating, setIsCreating] = useState(false);
    const inputRef = useRef(null);

    const form = useForm({
        title: "",
    });

    function openCreate() {
        setIsCreating(true);

        requestAnimationFrame(() => {
            inputRef.current?.focus();
        });
    }

    function closeCreate() {
        setIsCreating(false);
        form.reset();
        form.clearErrors();
    }

    function submit(e) {
        e.preventDefault();

        if (!form.data.title.trim()) {
            return;
        }

        form.post(route("tasks.store"), {
            preserveScroll: true,
            onSuccess: () => {
                form.reset();
                setIsCreating(false);
            },
        });
    }

    if (!isCreating) {
        return (
            <button
                type="button"
                onClick={openCreate}
                className="group flex w-full items-center gap-3 rounded-2xl border border-dashed border-zinc-800 bg-zinc-900/30 px-4 py-4 text-left text-sm text-zinc-500 transition-all hover:border-orange-500/30 hover:bg-orange-500/5 hover:text-orange-400"
            >
                <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-zinc-800 text-zinc-400 transition-all group-hover:bg-orange-500/10 group-hover:text-orange-400">
                    <Icon icon="lucide:plus" />
                </span>

                <span className="font-medium">Adicionar nova tarefa</span>
            </button>
        );
    }

    return (
        <form
            onSubmit={submit}
            className="rounded-2xl border border-orange-500/20 bg-zinc-900/60 p-4 shadow-[0_0_30px_-18px_rgba(249,115,22,0.8)]"
        >
            <div className="flex items-center gap-3">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-orange-500/10 text-orange-400">
                    <Icon icon="lucide:plus" />
                </span>

                <input
                    ref={inputRef}
                    type="text"
                    value={form.data.title}
                    onChange={(e) => form.setData("title", e.target.value)}
                    onKeyDown={(e) => {
                        if (e.key === "Escape") {
                            closeCreate();
                        }
                    }}
                    placeholder="Nome da tarefa..."
                    className="flex-1 border-none bg-transparent text-sm text-zinc-100 placeholder:text-zinc-600 focus:outline-none focus:ring-0"
                />

                <button
                    type="button"
                    onClick={closeCreate}
                    className="rounded-lg px-3 py-2 text-xs font-medium text-zinc-500 transition-all hover:bg-zinc-800 hover:text-zinc-200"
                >
                    Cancelar
                </button>

                <button
                    type="submit"
                    disabled={form.processing || !form.data.title.trim()}
                    className="flex items-center gap-2 rounded-xl bg-orange-500 px-3 py-2 text-xs font-bold text-white transition-all hover:bg-orange-400 disabled:cursor-not-allowed disabled:opacity-50"
                >
                    Criar
                    <Icon icon="lucide:arrow-right" />
                </button>
            </div>

            {form.errors.title && (
                <p className="mt-3 text-xs text-red-400">{form.errors.title}</p>
            )}
        </form>
    );
}
