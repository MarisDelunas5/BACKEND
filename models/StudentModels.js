import pool from './db.js';

export const getStudent = async () => {
    const [rows] = await pool.query("SELECT * FROM tblstudent");
    return rows;
};

export const insertStudent = async (name, srcode, course) => {
    const [result] = await pool.query(
        "INSERT INTO tblstudent (`sr code`, name, course) VALUES (?, ?, ?)",
        [srcode, name, course]
    );
    return result.insertId;
};

export const updateStudentStatus = async (name, srcode, course, id) => {
    const [result] = await pool.query(
        "UPDATE tblstudent SET `sr code` = ?, name = ?, course = ? WHERE id = ?",
        [srcode, name, course, id]
    );
    return result.affectedRows;
};

export const deleteStudent = async (id) => {
    const [result] = await pool.query(
        "DELETE FROM tblstudent WHERE id = ?",
        [id]
    );
    return result.affectedRows;
};
