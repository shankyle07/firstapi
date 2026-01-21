const express = require("express");
const cors = require("cors");
require("dotenv").config();
const db = require("./db");

const app = express();
app.use(cors());
app.use(express.json());

/* Get all students */
app.get("/students", async (req, res) => {
    const [rows] = await db.query("SELECT * FROM tbl_student");
    res.json(rows);
});

/* Get single student */
app.get("/students/:id", async (req, res) => {
    const [rows] = await db.query(
        "SELECT * FROM tbl_student WHERE id = ?",
        [req.params.id]
    );
    res.json(rows[0]);
});

/* Add new student */
app.post("/students", async (req, res) => {
    const {
        firstname,
        lastname,
        gender,
        age,
        course_id,
        department_id,
        status
    } = req.body;

    await db.query(
        `INSERT INTO tbl_student
        (firstname, lastname, gender, age, course_id, department_id, status)
        VALUES (?, ?, ?, ?, ?, ?, ?)`,
        [firstname, lastname, gender, age, course_id, department_id, status]
    );

    res.json({ message: "Student added successfully" });
});

/* Update student info */
app.put("/students/:id", async (req, res) => {
    const {
        firstname,
        lastname,
        gender,
        age,
        course_id,
        department_id,
        status
    } = req.body;

    await db.query(
        `UPDATE tbl_student SET
        firstname=?, lastname=?, gender=?, age=?,
        course_id=?, department_id=?, status=?
        WHERE id=?`,
        [
            firstname,
            lastname,
            gender,
            age,
            course_id,
            department_id,
            status,
            req.params.id
        ]
    );

    res.json({ message: "Student updated successfully" });
});

/* Update status only */
app.patch("/students/status/:id", async (req, res) => {
    await db.query(
        "UPDATE tbl_student SET status=? WHERE id=?",
        [req.body.status, req.params.id]
    );
    res.json({ message: "Status updated" });
});

/* Delete student */
app.delete("/students/:id", async (req, res) => {
    await db.query(
        "DELETE FROM tbl_student WHERE id=?",
        [req.params.id]
    );
    res.json({ message: "Student deleted" });
});

app.listen(process.env.PORT, () => {
    console.log(`Server running on http://localhost:${process.env.PORT}`);
});
