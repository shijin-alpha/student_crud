const Student = require("../models/Student");

// GET ALL STUDENTS
exports.getStudents = async (req, res) => {

    try {

        const students = await Student.find();

        res.status(200).json(students);

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

};

// GET SINGLE STUDENT
exports.getStudentById = async (req, res) => {

    try {

        const student = await Student.findById(req.params.id);

        res.status(200).json(student);

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

};

// ADD STUDENT
exports.addStudent = async (req, res) => {

    try {

        const student = new Student(req.body);

        await student.save();

        res.status(201).json(student);

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

};

// UPDATE STUDENT
exports.updateStudent = async (req, res) => {

    try {

        const student = await Student.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true }
        );

        res.status(200).json(student);

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

};

// DELETE STUDENT
exports.deleteStudent = async (req, res) => {

    try {

        await Student.findByIdAndDelete(req.params.id);

        res.status(200).json({
            message: "Student Deleted"
        });

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

};