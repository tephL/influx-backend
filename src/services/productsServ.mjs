import { pool } from "./db.mjs";

export async function createProduct({ user_id, name, price }){
    const p = await pool.query(
        "INSERT INTO products(user_id, name, price) VALUES($1, $2, $3, $4)", 
        [user_id, name, price]
    );
    return p.rows;
}
