const request = require("supertest");
const app = require("../app");
const path = require("path");

describe("Automated API Testing Lab", () => {

  test("GET /health should return status UP", async () => {
    const res = await request(app).get("/health");

    expect(res.statusCode).toBe(200);
    expect(res.body.status).toBe("UP");
  });

  test("POST /api/user/upload should upload file", async () => {
    const res = await request(app)
      .post("/api/user/upload")
      .attach("profilePic", path.join(__dirname, "sample.jpg"));

    expect(res.statusCode).toBe(201);
  });

});