import { useState } from "react";
import { useNavigate } from "react-router-dom";

import StudentForm from "../components/StudentForm";
import * as studentService from "../services/studentService";
import { validateStudent } from "../utils/validateStudent";

function AddStudent() {
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [course, setCourse] = useState("");
  const [errors, setErrors] = useState({});

  const handleSubmit = async () => {
    const newErrors = validateStudent({ name, email, course });
    setErrors(newErrors);

    if (Object.keys(newErrors).length > 0) return;

    try {
      await studentService.addStudent({ name, email, course });
      navigate("/");
    } catch (error) {
      console.error(error);
      alert("Error Adding Student");
    }
  };

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-6">Add Student</h1>

      <StudentForm
        name={name}
        setName={setName}
        email={email}
        setEmail={setEmail}
        course={course}
        setCourse={setCourse}
        handleSubmit={handleSubmit}
        editMode={false}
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

export default AddStudent;
