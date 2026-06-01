import { useEffect, useState } from 'react'
import { Student } from '../../../domain/student/student.type'

type Props = {
    students: Student[];
    currentStudent?: Student | null;
    addTask: (title: string, assignedTo: string, assignedToName: string) => Promise<void>;
};

export default function TaskForm({ students, currentStudent, addTask }: Props) {
    const [title, setTitle] = useState('');
    const [assignedTo, setAssignedTo] = useState('');
    const [isFocused, setIsFocused] = useState(false);

    useEffect(() => {
        if (currentStudent?.id) setAssignedTo(currentStudent.id);
    }, [currentStudent?.id]);

    const addTaskSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!title.trim()) return;
        try {
            await addTask(title.trim(), assignedTo, students.find(s => s.id === assignedTo)?.name || '');
            setTitle("");
            setAssignedTo("");
        } catch (err) {
            console.error("Error al agregar tarea:", err);
        }
    }

    const hasTitle = title.trim().length > 0;

    return (
        <form
            onSubmit={addTaskSubmit}
            className={`flex flex-col gap-5 sm:flex-row sm:items-end p-6 rounded-xl bg-base-200 border transition-colors duration-300 ${
                isFocused ? 'border-primary/20' : 'border-white/5'
            }`}
        >
            <div className="flex flex-col gap-2 flex-1">
                <label htmlFor="task-title" className="font-mono text-[11px] font-medium text-secondary/60 uppercase tracking-[0.08em]">
                    Detalle de tarea
                </label>
                <input
                    id="task-title"
                    type="text"
                    value={title}
                    placeholder="Escribe el detalle de la tarea"
                    onChange={(e) => setTitle(e.target.value)}
                    onFocus={() => setIsFocused(true)}
                    onBlur={() => setIsFocused(false)}
                    className="input input-sm w-full bg-white/[0.03] border border-white/5 text-base-content text-sm rounded-lg focus:border-primary/20 focus:bg-white/[0.05] focus:outline-none placeholder:text-white/20 transition-all duration-300"
                />
            </div>

            <div className="flex flex-col gap-2 flex-1">
                <label htmlFor="task-student" className="font-mono text-[11px] font-medium text-secondary/60 uppercase tracking-[0.08em]">
                    Estudiante asignado
                </label>
                <select
                    id="task-student"
                    value={assignedTo}
                    onChange={(e) => setAssignedTo(e.target.value)}
                    className="select select-sm w-full bg-white/[0.03] border border-white/5 text-sm rounded-lg focus:border-primary/20 focus:bg-white/[0.05] focus:outline-none transition-all duration-300"
                >
                    <option value="" disabled>Seleccionar estudiante</option>
                    {students.map((s) => (
                        <option key={s.id} value={s.id}>{s.name}</option>
                    ))}
                </select>
            </div>

            <button
                type="submit"
                disabled={!hasTitle}
                className={`btn btn-sm rounded-full font-mono text-[11px] uppercase tracking-[0.08em] shrink-0 border transition-all duration-300 ${
                    hasTitle
                        ? 'bg-primary/10 text-primary border-primary/25 hover:bg-primary/20'
                        : 'bg-white/[0.03] text-white/20 border-white/5 cursor-not-allowed'
                }`}
            >
                Guardar
            </button>
        </form>
    )
}
