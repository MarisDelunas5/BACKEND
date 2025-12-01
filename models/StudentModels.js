import pool from './db.js';

export const getStudent = async () => {
    const [rows] = await pool.query("SELECT * FROM tblstudent");
    return rows;
}

export const insertStudent = async (name, srcode, course) => {
    const [result] = await pool.query(
        "INSERT INTO tblstudent (sr code, name, course) VALUES (?, ?, ?)",
        [name, srcode, course]

    );
    return result.insertId;
    }

    export const updatestudentStatus = async (name, srcode, course, studentId) => {
        const [result] = await pool.query(
            "UPDATE tblstudent SET  sr code = ?, name = ? , course = ? WHERE StudentId = ?",
            [name, srcode, course, studentId]
        );
        return result.affectedRows;
    }

    export const deleteStudent = async (studentId) => {
        const [result] = await pool.query(
            "DELETE FROM tblstudent WHERE studentId = ?",
        );
        return result.affectedRows;
    }
