import { useEffect, useState } from 'react';

type Props = {
    isOpen: boolean;
    onClose: () => void;
    onRegister: (name: string, studentKey: string) => Promise<void>;
}

export default function StudentRegisterDialog({
                                                  isOpen,
                                                  onClose,
                                                  onRegister,
                                              }: Props) {
    const [name, setName] = useState('');
    const [studentKey, setStudentKey] = useState('');
    const [error, setError] = useState<string | null>(null);
    const [isSubmitting, setIsSubmitting] = useState(false);

    useEffect(() => {
        if (!isOpen) return;
        const handleKeyDown = (e: KeyboardEvent) => {
            if (e.key === 'Escape') onClose();
        };
        document.addEventListener('keydown', handleKeyDown);
        return () => document.removeEventListener('keydown', handleKeyDown);
    }, [isOpen, onClose]);

    if (!isOpen) return null;

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError(null);
        setIsSubmitting(true);
        try {
            await onRegister(name.trim(), studentKey.trim());
            setName('');
            setStudentKey('');
            onClose();
        } catch (err) {
            const message = err instanceof Error ? err.message : 'Error al registrar. Verifica tu conexión.';
            setError(message);
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div
            className="fixed inset-0 flex items-end sm:items-center justify-center z-50 px-0 sm:px-4 bg-black/60 backdrop-blur-sm"
            role="presentation"
            onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}
        >
            <div
                role="dialog"
                aria-modal="true"
                aria-labelledby="register-dialog-title"
                className="w-full sm:max-w-sm bg-base-200 border border-white/5 rounded-t-2xl sm:rounded-2xl p-6 pb-10 sm:pb-8 animate-[slideUp_0.3s_ease]"
            >
                <div className="mx-auto mb-6 sm:hidden w-9 h-1 rounded-full bg-white/10" />

                <div className="flex items-center justify-between mb-6">
                    <h2
                        id="register-dialog-title"
                        className="font-[Syne] text-lg font-extrabold text-base-content tracking-tight"
                    >
                        Registrar estudiante
                    </h2>
                    <button
                        type="button"
                        onClick={onClose}
                        aria-label="Cerrar diálogo"
                        className="flex items-center justify-center w-7 h-7 rounded-full bg-white/5 text-white/40 text-sm transition-all duration-300 hover:bg-white/10 hover:text-white/60 cursor-pointer border-none"
                    >
                        ✕
                    </button>
                </div>

                <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                    <div className="flex flex-col gap-2">
                        <label
                            htmlFor="register-name"
                            className="font-mono text-[11px] font-medium text-secondary/60 uppercase tracking-[0.08em]"
                        >
                            Nombre
                        </label>
                        <input
                            id="register-name"
                            type="text"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            placeholder="Ingresa el nombre"
                            className="input w-full bg-white/[0.03] border border-white/5 text-base-content text-sm rounded-lg focus:border-primary/20 focus:bg-white/[0.05] focus:outline-none placeholder:text-white/20 transition-all duration-300"
                            required
                        />
                    </div>

                    <div className="flex flex-col gap-2">
                        <label
                            htmlFor="register-student-key"
                            className="font-mono text-[11px] font-medium text-secondary/60 uppercase tracking-[0.08em]"
                        >
                            Matrícula
                        </label>
                        <input
                            id="register-student-key"
                            type="text"
                            value={studentKey}
                            onChange={(e) => setStudentKey(e.target.value)}
                            placeholder="Ingresa la matrícula"
                            className="input w-full bg-white/[0.03] border border-white/5 text-base-content text-sm rounded-lg focus:border-primary/20 focus:bg-white/[0.05] focus:outline-none placeholder:text-white/20 transition-all duration-300"
                            required
                        />
                    </div>

                    {error && (
                        <p
                            role="alert"
                            className="text-[13px] text-error bg-error/10 rounded-lg px-3 py-2.5 m-0 font-sans"
                        >
                            {error}
                        </p>
                    )}

                    <button
                        type="submit"
                        disabled={isSubmitting}
                        className={`btn w-full rounded-full font-mono text-[11px] uppercase tracking-[0.08em] border mt-2 transition-all duration-300 ${
                            isSubmitting
                                ? 'bg-primary/20 text-primary/40 border-primary/10 cursor-not-allowed'
                                : 'bg-primary/15 text-primary border-primary/25 hover:bg-primary/25 hover:border-primary/40'
                        }`}
                    >
                        {isSubmitting ? 'Registrando…' : 'Registrar'}
                    </button>
                </form>
            </div>

            <style>{`
        @keyframes slideUp {
          from {
            opacity: 0;
            transform: translateY(24px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
        </div>
    )
}
