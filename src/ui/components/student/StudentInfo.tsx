import type { Student } from "../../../domain/student/student.type"

type Props = {
    student: Student | null;
    onRegisterStudentOpen: () => void;
}

export default function StudentInfo({ student, onRegisterStudentOpen }: Props) {
    const isRegistered = student?.name && student?.studentKey;

    return (
        <section className="flex items-center justify-between p-5 gap-5 rounded-xl bg-base-200 border border-white/5">
            <dl className="flex flex-col gap-3">
                <div className="flex gap-3 items-baseline">
                    <dt className="font-mono text-[10px] font-medium text-secondary/50 uppercase tracking-[0.1em] min-w-[72px]">Nombre</dt>
                    <dd className={`text-sm font-semibold tracking-tight m-0 ${isRegistered ? 'text-base-content' : 'text-white/20'}`}>
                        {student?.name ?? "No registrado"}
                    </dd>
                </div>
                <div className="flex gap-3 items-baseline">
                    <dt className="font-mono text-[10px] font-medium text-secondary/50 uppercase tracking-[0.1em] min-w-[72px]">Matrícula</dt>
                    <dd className={`font-mono text-[13px] m-0 tracking-[0.03em] ${isRegistered ? 'text-base-content/60' : 'text-white/20'}`}>
                        {student?.studentKey ?? "——"}
                    </dd>
                </div>
            </dl>

            <div className="flex flex-col items-end gap-2">
                {!isRegistered && (
                    <span className="font-mono text-[10px] text-primary uppercase tracking-[0.06em] opacity-80 animate-pulse">
                        Requerido
                    </span>
                )}
                <button
                    type="button"
                    onClick={onRegisterStudentOpen}
                    className={`btn btn-sm btn-outline rounded-full font-mono text-[11px] uppercase tracking-[0.06em] normal-case border ${
                        isRegistered
                            ? 'text-secondary/60 border-secondary/30 hover:bg-secondary/10 hover:text-secondary/80 hover:border-secondary/50'
                            : 'bg-primary/10 text-primary border-primary/20 hover:bg-primary/20'
                    }`}
                >
                    {isRegistered ? 'Cambiar' : 'Registrar'}
                </button>
            </div>
        </section>
    )
}