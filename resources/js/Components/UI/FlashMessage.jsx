import { usePage } from "@inertiajs/react";
import { useEffect, useState } from "react";

export default function FlashMessage() {
    const { flash } = usePage().props;
    const [visible, setVisible] = useState(false);
    console.log(usePage().props);

    useEffect(() => {
        if (flash?.success) {
            setVisible(true);
            const timer = setTimeout(() => setVisible(false), 6000);
            return () => clearTimeout(timer);
        }
    }, [flash]);

    if (!visible || !flash.success) return null;

    console.log(flash);

    return (
        <div className="bg-green-500 z-50 text-white p-4 mb-4 rounded shadow">
            {flash.success}
        </div>
    );
}
