import clsx from "clsx";
import { useTranslation } from "react-i18next";

export default function Select({
    className,
    options = [],
    translationKey,
    label,
    getLabel,
    getValue,
    ...props
}) {
    const { t } = useTranslation();

    const resolveValue = getValue ?? ((option) => option.value ?? option);

    const resolveLabel =
        getLabel ??
        ((option) => {
            const value = option.label ?? option.value ?? option;

            return translationKey ? t(`${translationKey}.${value}`) : value;
        });

    return (
        <div>
            <label className="block text-xs text-zinc-400 mb-2">{label}</label>

            <select
                {...props}
                className={clsx(
                    "w-full bg-zinc-900 border border-zinc-800 rounded-xl px-3 py-2 text-sm text-orbit-light focus:outline-none focus:border-orange-500",
                    className,
                )}
            >
                {options.map((option) => (
                    <option
                        key={resolveValue(option)}
                        value={resolveValue(option)}
                    >
                        {resolveLabel(option)}
                    </option>
                ))}
            </select>
        </div>
    );
}
