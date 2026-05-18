import { Icon } from "@iconify/react";

const views = [
    {
        value: "list",
        label: "Lista",
        icon: "lucide:list",
    },
    {
        value: "kanban",
        label: "Kanban",
        icon: "lucide:columns-3",
    },
    {
        value: "calendar",
        label: "Calendário",
        icon: "lucide:calendar-days",
    },
];

export default function TaskViewSwitcher({ value, onChange }) {
    return (
        <div className="flex items-center bg-zinc-900 p-1 rounded-lg border border-zinc-800">
            {views.map((view) => {
                const active = value === view.value;

                return (
                    <button
                        key={view.value}
                        type="button"
                        onClick={() => onChange(view.value)}
                        className={[
                            "px-3 py-1.5 text-xs font-medium rounded-md flex items-center gap-2 transition",
                            active
                                ? "bg-zinc-800 text-white shadow-sm"
                                : "text-zinc-400 hover:text-white",
                        ].join(" ")}
                    >
                        <Icon icon={view.icon} />
                        {view.label}
                    </button>
                );
            })}
        </div>
    );
}
