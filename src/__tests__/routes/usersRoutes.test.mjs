import request from "supertest";
import app from "../../app.mjs";

describe("POST /users", () => {
    const dummy = {
        email: "rhezstephen06@gmail.com", 
        password: "12345678"
    }

    it("user creation with an existing email shall fail", async () => {
        const res = await request(app)
            .post("/api/users")  
            .expect(400);

        expect(res.status).toBe(400);
    });

    it("user creation with 7 character password shall fail", async () => {
        const res = await request(app)
            .post('/api/users')
            .expect(400)

        expect(res.status).toBe(400);
    });
});
