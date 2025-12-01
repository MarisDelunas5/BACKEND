import pool from './db.js';

export const getBooks = async () => {
    const [rows] = await pool.query("SELECT * FROM tblbook");
    return rows;
};

export const insertBook = async (Title, Genre, Status) => {
    const [result] = await pool.query(
        "INSERT INTO tblbook (Title, Genre, Status) VALUES (?, ?, ?)",
        [Title, Genre, Status]
    );
    return result.insertId;
};

export const updateBookStatus = async (Title, Genre, Status, bookId) => {
    const [result] = await pool.query(
        "UPDATE tblbook SET Title = ?, Genre = ?, Status = ? WHERE id = ?",  
       
        [Title, Genre, Status, bookId]
    );
    return result.affectedRows;
};

export const deleteBook = async (bookId) => {
    const [result] = await pool.query(
        "DELETE FROM tblbook WHERE id = ?",  
        
        [bookId]
    );
    return result.affectedRows;
};
