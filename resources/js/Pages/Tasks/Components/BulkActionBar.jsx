import { Icon } from "@iconify/react";
import { router } from "@inertiajs/react";

export default function BulkActionBar({ selectedTaskIds, onClearSelection }) {
    function completeSelectedTasks() {
        router.patch(
            route("tasks.complete-many"),
            { ids: selectedTaskIds },
            {
                preserveScroll: true,
                onSuccess: onClearSelection,
            },
        );
    }

    function deleteSelectedTasks() {
        router.delete(route("tasks.destroy-many"), {
            data: { ids: selectedTaskIds },
            preserveScroll: true,
            onSuccess: onClearSelection,
        });
    }

    return (
        <div className="fixed bottom-6 left-1/2 z-50 flex -translate-x-1/2 items-center gap-2 rounded-2xl border border-orange-500/20 bg-zinc-950/95 px-3 py-2 shadow-[0_0_40px_-16px_rgba(249,115,22,0.8)] backdrop-blur">
            <div className="flex items-center gap-2 px-2">
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-orange-500 text-[11px] font-bold text-white">
                    {selectedTaskIds.length}
                </span>

                <span className="text-xs font-medium text-orange-200">
                    selecionadas
                </span>
            </div>

            <span className="h-5 w-px bg-orange-500/20" />

            <button
                type="button"
                onClick={completeSelectedTasks}
                className="flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-medium text-zinc-300 hover:text-green-300 hover:bg-green-500/10 transition-all"
            >
                <Icon icon="lucide:check-circle-2" className="text-sm" />
                Finalizar
            </button>

            <button
                type="button"
                className="flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-medium text-zinc-300 hover:text-blue-300 hover:bg-blue-500/10 transition-all"
            >
                <Icon icon="lucide:archive" className="text-sm" />
                Arquivar
            </button>

            <button
                type="button"
                onClick={deleteSelectedTasks}
                className="flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-medium text-zinc-300 hover:text-red-300 hover:bg-red-500/10 transition-all"
            >
                <Icon icon="lucide:trash-2" className="text-sm" />
                Excluir
            </button>

            <span className="h-5 w-px bg-zinc-800" />

            <button
                type="button"
                onClick={onClearSelection}
                className="rounded-lg px-2.5 py-1.5 text-xs font-medium text-zinc-500 hover:text-zinc-200 hover:bg-zinc-800 transition-all"
            >
                Cancelar
            </button>
        </div>
    );
}
