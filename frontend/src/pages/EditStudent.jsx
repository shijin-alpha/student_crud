import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";

import StudentForm from "../components/StudentForm";
import * as studentService from "../services/studentService";
import { validateStudent } from "../utils/validateStudent";

function EditStudent() {
  const navigate = useNavigate();
  const { id } = useParams();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [course, setCourse] = useState("");
  const [errors, setErrors] = useState({});

  useEffect(() => {
    loadStudent();
  }, []);

  const loadStudent = async () => {
    try {
      const response = await studentService.getStudentById(id);
      setName(response.data.name);
      setEmail(response.data.email);
      setCourse(response.data.course);
    } catch (error) {
      console.error(error);
      alert("Error Loading Student");
    }
  };

  const handleSubmit = async () => {
    const newErrors = validateStudent({ name, email, course });
    setErrors(newErrors);

    if (Object.keys(newErrors).length > 0) return;

    try {
      await studentService.updateStudent(id, { name, email, course });
      navigate("/");
    } catch (error) {
      console.error(error);
      alert("Error Updating Student");
    }
  };

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-6">Edit Student</h1>

      <StudentForm
        name={name}
        setName={setName}
        email={email}
        setEmail={setEmail}
        course={course}
        setCourse={setCourse}
        handleSubmit={handleSubmit}
        editMode={true}
        errors={errors}
      />

      <button
        onClick={() => navigate("/")}
        className="mt-4 bg-gray-500 text-white px-4 py-2 rounded"
      >
        Back
      </button>
    </div>
  );
}

export default EditStudent;
