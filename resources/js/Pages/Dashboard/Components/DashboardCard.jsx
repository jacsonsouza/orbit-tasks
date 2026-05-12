import { Icon } from "@iconify/react";

export default function DashboardCard({
    icon,
    label,
    value,
    highlight = false,
}) {
    return (
        <div
            className={[
                "rounded-2xl border p-5",
                highlight
                    ? "border-orange-500/20 bg-orange-500/10"
                    : "border-zinc-800 bg-zinc-900/40",
            ].join(" ")}
        >
            <div className="mb-4 flex items-center justify-between">
                <span
                    className={[
                        "flex h-10 w-10 items-center justify-center rounded-xl",
                        highlight
                            ? "bg-orange-500/15 text-orange-400"
                            : "bg-zinc-800 text-zinc-400",
                    ].join(" ")}
                >
                    <Icon icon={icon} />
                </span>
            </div>

            <strong className="block text-2xl font-bold text-white">
                {value}
            </strong>

            <span className="mt-1 block text-sm text-zinc-500">{label}</span>
        </div>
    );
}
