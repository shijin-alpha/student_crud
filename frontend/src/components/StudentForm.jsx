function StudentForm({
  name,
  setName,
  email,
  setEmail,
  course,
  setCourse,
  handleSubmit,
  editMode,
  errors
}) {
  return (
    <div className="max-w-md">

      <div className="mb-4">
        <label className="block mb-2 font-semibold">
          Name
        </label>

        <input
          type="text"
          placeholder="Enter Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className={`w-full p-2 rounded border ${
            errors?.name
              ? "border-red-500"
              : "border-gray-300"
          }`}
        />

        {errors?.name && (
          <p className="text-red-500 text-sm mt-1">
            {errors.name}
          </p>
        )}
      </div>

      <div className="mb-4">
        <label className="block mb-2 font-semibold">
          Email
        </label>

        <input
          type="email"
          placeholder="Enter Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className={`w-full p-2 rounded border ${
            errors?.email
              ? "border-red-500"
              : "border-gray-300"
          }`}
        />

        {errors?.email && (
          <p className="text-red-500 text-sm mt-1">
            {errors.email}
          </p>
        )}
      </div>

      <div className="mb-6">
        <label className="block mb-2 font-semibold">
          Course
        </label>

        <input
          type="text"
          placeholder="Enter Course"
          value={course}
          onChange={(e) => setCourse(e.target.value)}
          className={`w-full p-2 rounded border ${
            errors?.course
              ? "border-red-500"
              : "border-gray-300"
          }`}
        />

        {errors?.course && (
          <p className="text-red-500 text-sm mt-1">
            {errors.course}
          </p>
        )}
      </div>

      <button
        onClick={handleSubmit}
        className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded"
      >
        {editMode ? "Update Student" : "Add Student"}
      </button>

    </div>
  );
}

export default StudentForm;