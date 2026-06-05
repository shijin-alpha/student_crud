import StudentRow from "./StudentRow";

function StudentTable({
  students,
  loadStudents
}) {
  return (

    <table className="w-full border border-gray-300">

      <thead className="bg-gray-200">
        <tr>
          <th className="border p-3">Name</th>
          <th className="border p-3">Email</th>
          <th className="border p-3">Course</th>
          <th className="border p-3">Actions</th>
        </tr>
      </thead>

      <tbody>

        {students.map((student) => (

          <StudentRow
            key={student._id}
            student={student}
            loadStudents={loadStudents}
          />

        ))}

      </tbody>

    </table>

  );
}

export default StudentTable;