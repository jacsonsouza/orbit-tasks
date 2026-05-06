import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";

export default function Create() {
    return (
        <AuthenticatedLayout>
            <div className="mb-8">
                <h1 className="text-2xl font-semibold">Nova tarefa</h1>
                <p className="text-sm text-gray-500">
                    Preencha os dados completos da tarefa.
                </p>
            </div>
        </AuthenticatedLayout>
    );
}