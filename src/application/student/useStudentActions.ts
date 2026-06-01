import { useEffect, useState } from "react";
import type { Student } from "../../domain/student/student.type";
import registerStudent from "./registerStudent";
import { loadCurrentStudent } from "../../infrastructure/student/student.local";
import { subscribeStudentsRealtime } from "../../infrastructure/student/student.firestore";

export default function useStudentActions() {
  const [student, setStudent] = useState<Student | null>(null);
  const [students, setStudents] = useState<Student[]>([]);
  const [isRegisterOpen, setIsRegisterOpen] = useState(false);

  useEffect(() => {
    setStudent(loadCurrentStudent());
    const unsubscribe = subscribeStudentsRealtime(setStudents);
    return () => unsubscribe();
  }, []);

  const openRegisterDialog = () => setIsRegisterOpen(true);
  const closeRegisterDialog = () => setIsRegisterOpen(false);

  const registerCurrentStudent = async (
    name: string,
    studentKey: string
  ): Promise<void> => {
    const registeredStudent = await registerStudent(name, studentKey);
    setStudent(registeredStudent);
  };

  return {
    student,
    students,
    isRegisterOpen,
    openRegisterDialog,
    closeRegisterDialog,
    registerCurrentStudent,
  };
}
