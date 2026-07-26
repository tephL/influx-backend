import { pool } from "./db.mjs";
import { hashPassword } from "./hashPassword.mjs";

export async function createUser({email, password }){
    const text = "INSERT INTO users(email, hashed_password) VALUES($1, $2)";
    const values = [email, hashPassword(password)];
    const user = await pool.query(text, values);
    return user.rows;
}

export async function getUsers({ page, limit }){
    const users = await pool.query(
        "SELECT * FROM users WHERE archived_at IS NULL ORDER BY user_id OFFSET $1 LIMIT $2",
        [(page - 1) * limit, limit + 1]
    );
    return users.rows;
}

export async function getUserByEmail(email){
    const user = await pool.query(
        "SELECT * FROM users WHERE email = $1", 
        [email]
    );
    return user.rows;
}

export async function updateUser({ user_id, ...updates }){
    let ctr = 2;
    const values = [user_id];
    const mappedUpdates = Object.entries(updates).map(([key, value]) => {
        if(key == "password"){
            values.push(hashPassword(value));
            return `hashed_password = $${ctr++}`;
        }
        values.push(value);
        return `${key} = $${ctr++}` 
    });
    const text = `UPDATE users SET ${mappedUpdates.join(', ')} WHERE user_id = $1`;
    return await query(text, values);
}

export async function archiveUser({ user_id }){
    return await pool.query(
        "UPDATE users SET archived_at = NOW() WHERE user_id = $1",
        [user_id]
    );
}
