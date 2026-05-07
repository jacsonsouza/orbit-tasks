import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";

import RichEditor from "@/Components/UI/RichEditor/RichEditor";
import TaskForm from "./Partials/Form";

export default function Create() {
    return (
        <AuthenticatedLayout>
            <div className="max-w-225 mx-auto">
                <div className="mb-12 text-center">
                    <h1 className="text-5xl font-bold tracking-tighter mb-4">
                        Criar nova tarefa
                    </h1>

                    <p className="text-zinc-400 text-lg">
                        Defina seus objetivos e organize seu workspace com
                        clareza máxima.
                    </p>
                </div>

                <TaskForm />
            </div>
        </AuthenticatedLayout>
    );
}
