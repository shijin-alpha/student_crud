import { useNavigate } from "react-router-dom";
import * as studentService from "../services/studentService";

function StudentRow({ student, loadStudents }) {

  const navigate = useNavigate();

  const handleEdit = () => {
    navigate(`/edit/${student._id}`);
  };

  const handleDelete = async () => {

    const confirmDelete = window.confirm(
      "Are you sure you want to delete this student?"
    );

    if (!confirmDelete) return;

    try {

      await studentService.deleteStudent(
        student._id
      );

      loadStudents();

    } catch (error) {

      console.log(error);
      alert("Error Deleting Student");

    }

  };

  return (

    <tr className="text-center">

      <td className="border p-3">
        {student.name}
      </td>

      <td className="border p-3">
        {student.email}
      </td>

      <td className="border p-3">
        {student.course}
      </td>

      <td className="border p-3">

        <button
          onClick={handleEdit}
          className="bg-green-500 hover:bg-green-600 text-white px-3 py-1 rounded mr-2"
        >
          Edit
        </button>

        <button
          onClick={handleDelete}
          className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded"
        >
          Delete
        </button>

      </td>

    </tr>

  );

}

export default StudentRow;