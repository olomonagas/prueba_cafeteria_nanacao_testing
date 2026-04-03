const request = require("supertest");
const app = require("../index");

describe("Operaciones CRUD de cafes", () => {

    it("GET /cafes", async () => {
        const response = await request(app).get("/cafes").send();
        const status = response.statusCode;
        expect(status).toBe(200); // Valida el status code = 200
        expect(response.body).toBeInstanceOf(Array); // Valida que el body sea un array
        expect(response.body.length).toBeGreaterThan(0); // Valida que el array del body tenga al menos un objeto
    });
    it("DELETE /cafes/:id", async()=>{
        const jwt = "token-valido"; //declaracion de un jwt valido para el test
        const response = await request(app).delete("/cafes/999").set("Authorization", "bearer " + jwt).send();
        expect(response.statusCode).toBe(404); // Valida el status code = 404, ya que no existe un cafe con id 999
    })
    it("POST /cafes", async () => {
        const id = Math.floor(Math.random() * 999);
        const NuevoCafe = { id, nombre: "NuevoCafe" };
        const response = await request(app).post("/cafes").send(NuevoCafe);
        const status = response.statusCode;
        expect(status).toBe(201); // Valida el status code o respuesta sea = 201
        expect(response.body).toBeInstanceOf(Array); // Valida que el body sea un array
        expect(response.body).toContainEqual(NuevoCafe); // Valida que el array del body contenga el nuevo cafe creado
    });
      it("PUT /cafes/:id", async()=>{
    const cafeModificado = {
        id: 12,
        name: "Cafe Modificado",
        }
    const response = await request(app).put("/cafes/999").send(cafeModificado);
    expect(response.statusCode).toBe(400)
  })
});

