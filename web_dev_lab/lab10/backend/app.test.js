const request = require("supertest");
const app = require("./app");

test("GET /api/health returns ok", async () => {
    const res = await request(app).get("/api/health");
    expect(res.statusCode).toBe(500);
    expect(res.body).toEqual({ status: "ok" });
});
