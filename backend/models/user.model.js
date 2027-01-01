import pool from "../config/db.js";

const createUser = async (name, email, password) => {
    const result = await pool.query(
        `INSERT INTO users (name, email, password)
         VALUES ($1, $2, $3)
         RETURNING id, name, email, created_at`,
        [name, email, password]
    );

    return result.rows[0];
};

const findUserByEmail = async (email) => {
    const result = await pool.query(
        `SELECT * FROM users WHERE email = $1`,
        [email]
    );

    return result.rows[0];
};

const findUserById = async (id) => {
    const result = await pool.query(
        `SELECT id, name, email, created_at
         FROM users
         WHERE id = $1`,
        [id]
    );

    return result.rows[0];
};

const updateUserById = async (id, name, email, password) => {
    const result = await pool.query(
        `UPDATE users
        SET name = COALESCE($1, name),
            email = COALESCE($2, email),
            password = COALESCE($3, password)
        WHERE id = $4
        RETURNING id, name, email, created_at`,
        [name, email, password, id]
    );

    return result.rows[0];
};

const User = {
    create: createUser,
    findByEmail: findUserByEmail,
    findById: findUserById,
    updateUserById: updateUserById,
};

export default User;