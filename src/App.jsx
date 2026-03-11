import { useState, useEffect } from "react";
import StudentForm from "./components/StudentForm";
import StudentTable from "./components/StudentTable";
import studentsData from "./data/students.json";
import "./App.css";

function App() {

  const [students, setStudents] = useState([]);
  const [editingStudent, setEditingStudent] = useState(null);
  const [loading, setLoading] = useState(true);

  // simulate API loading
  useEffect(() => {
    setTimeout(() => {
      setStudents(studentsData);
      setLoading(false);
    }, 1000);
  }, []);

  // CREATE
  const addStudent = (student) => {
    const newStudent = {
      ...student,
      id: Date.now()
    };
    setStudents([...students, newStudent]);
  };

  // UPDATE
  const updateStudent = (updatedStudent) => {
    const updatedList = students.map((student) =>
      student.id === updatedStudent.id ? updatedStudent : student
    );

    setStudents(updatedList);
    setEditingStudent(null);
  };

  // DELETE
  const deleteStudent = (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this student?"
    );

    if (confirmDelete) {
      setStudents(students.filter((student) => student.id !== id));
    }
  };

  if (loading) {
    return <h2>Loading students...</h2>;
  }

  return (
    <div className="container">

      <h1>Students Table</h1>

      <StudentForm
        addStudent={addStudent}
        updateStudent={updateStudent}
        editingStudent={editingStudent}
      />

      <StudentTable
        students={students}
        deleteStudent={deleteStudent}
        setEditingStudent={setEditingStudent}
      />

    </div>
  );
}

export default App;