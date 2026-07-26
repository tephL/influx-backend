import { pool } from "./db.mjs";

export async function createProduct({ user_id, name, price }){
    const p = await pool.query(
        "INSERT INTO products(user_id, name, price) VALUES($1, $2, $3)", 
        [user_id, name, price]
    );
    return p.rows;
}

export async function getProducts({ user_id, page, limit }){
    const p = await pool.query(
        "SELECT * FROM products WHERE user_id = $1 AND archived_at IS NULL ORDER BY product_id OFFSET $2 LIMIT $3",
        [user_id, limit * (page - 1), limit]
    );
    return p.rows;
}
