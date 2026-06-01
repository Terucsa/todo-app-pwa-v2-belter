import TaskForm from "../components/task/TaskForm"
import TaskList from "../components/task/TaskList"
import StudentInfo from "../components/student/StudentInfo"
import StudentRegisterDialog from "../components/student/StudentRegisterDialog"
import useTaskActions from "../../application/task/useTaskActions"
import useStudentActions from "../../application/student/useStudentActions"

function HomePage() {
    const {
        student, students, isRegisterOpen,
        openRegisterDialog, closeRegisterDialog, registerCurrentStudent,
    } = useStudentActions()

    const { tasks, isLoading, addTask, onComplete } = useTaskActions(student?.id)
    return (
        <div className="flex flex-col min-h-screen bg-base-100 text-base-content font-sans">
            <header className="sticky top-0 z-10 px-6 py-4 md:px-8 bg-base-100/80 backdrop-blur-xl border-b border-white/5">
                <div className="flex items-center gap-3 w-full max-w-2xl mx-auto">
                    <span className="w-[7px] h-[7px] rounded-full bg-primary shadow-[0_0_10px_rgba(232,197,71,0.4)] animate-pulse" />
                    <h1 className="font-[Syne] text-[13px] font-extrabold uppercase tracking-[0.2em]">
                        TO DO
                    </h1>
                </div>
            </header>

            <main className="flex flex-col flex-1 gap-10 px-6 py-10 md:px-8 w-full max-w-2xl mx-auto">
                <StudentInfo student={student} onRegisterStudentOpen={openRegisterDialog} />

                <section aria-label="Agregar tarea">
                    <TaskForm addTask={addTask} students={students} currentStudent={student} />
                </section>

                <section aria-label="Tareas">
                    <p className="font-mono text-[11px] font-medium text-secondary/60 uppercase tracking-[0.12em] mb-4">
                        Lista de tareas
                    </p>
                    <TaskList tasks={tasks} onComplete={onComplete} />
                </section>
            </main>

            <StudentRegisterDialog isOpen={isRegisterOpen} onClose={closeRegisterDialog} onRegister={registerCurrentStudent} />

            <footer className="py-8 text-center font-mono text-[11px] text-white/20 uppercase tracking-[0.15em]">
                UMES
            </footer>
        </div>
    )
}

export default HomePage
