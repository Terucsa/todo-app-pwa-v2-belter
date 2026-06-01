import TaskItem from "./TaskItem"
import type { Task } from "../../../domain/task/task.type"

type Props = {
    tasks: Task[];
    onComplete: (id: string, completed: boolean) => void;
};

export default function TaskList({ tasks, onComplete }: Props) {
    if (tasks.length === 0) {
        return (
            <div role="status" className="flex flex-col items-center justify-center gap-3 py-16 rounded-xl border border-dashed border-white/5 bg-white/[0.015]">
                <span className="text-2xl opacity-30 grayscale">☐</span>
                <p className="text-sm font-medium text-secondary/60">No hay tareas registradas.</p>
                <p className="font-mono text-[11px] text-white/20">Agrega tu primera tarea arriba</p>
            </div>
        )
    }

    return (
        <ul className="flex flex-col gap-2.5 list-none p-0 m-0">
            {tasks.map((task) => (
                <li key={task.id}>
                    <TaskItem task={task} onComplete={onComplete} />
                </li>
            ))}
        </ul>
    )
}