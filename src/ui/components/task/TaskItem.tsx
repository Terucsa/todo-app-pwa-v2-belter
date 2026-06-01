import type { Task } from "../../../domain/task/task.type"

type Props = {
    task: Task;
    onComplete: (id: string, completed: boolean) => void;
};

export default function TaskItem({ task, onComplete }: Props) {
    return (
        <article className="flex items-center justify-between gap-4 p-4 rounded-[10px] bg-base-200 border border-white/5 transition-all duration-300 hover:border-white/[0.08] hover:bg-base-300">
            <div className="flex flex-col items-start gap-1.5 min-w-0">
                <div className="flex items-center gap-2.5 w-full">
                    <span className={`w-1.5 h-1.5 rounded-full shrink-0 transition-all duration-300 ${
                        task.completed ? 'bg-white/10' : 'bg-primary shadow-[0_0_6px_rgba(232,197,71,0.35)]'
                    }`} />
                    <span className={`truncate text-sm font-medium tracking-tight transition-colors duration-300 ${
                        task.completed ? 'text-white/20 line-through' : 'text-base-content'
                    }`}>
                        {task.title}
                    </span>
                </div>
                <span className="font-mono text-[11px] text-secondary/60 pl-3.5">
                    {task.assignedtoName}
                </span>
            </div>

            <button
                type="button"
                onClick={() => onComplete(task.id, task.completed)}
                disabled={task.completed}
                className={`btn btn-xs rounded-full font-mono text-[11px] uppercase tracking-[0.04em] shrink-0 border transition-all duration-300 ${
                    task.completed
                        ? 'bg-white/[0.02] text-white/15 border-white/5 opacity-40 cursor-not-allowed'
                        : 'bg-primary/10 text-primary border-primary/20 hover:bg-primary/20'
                }`}
            >
                {task.completed ? 'Completada' : 'Completar'}
            </button>
        </article>
    )
}