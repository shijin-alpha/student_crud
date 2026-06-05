import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import * as studentService from "../services/studentService";
import StudentTable from "../components/StudentTable";

function Home() {

    const navigate = useNavigate();

    const [students, setStudents] = useState([]);

    useEffect(() => {
        loadStudents();
    }, []);

    const loadStudents = async () => {

        try {

            const response =
                await studentService.getStudents();

            setStudents(response.data);

        } catch (error) {
            console.log(error);
        }

    };

    return (

        <div className="p-6">

            <div className="flex justify-between items-center mb-6">

                <h1 className="text-3xl font-bold">
                    Student List
                </h1>

                <button
                    onClick={() => navigate("/add")}
                    className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded"
                >
                    Add Student
                </button>

            </div>

            <StudentTable
                students={students}
                loadStudents={loadStudents}
            />

        </div>

    );

}

export default Home;