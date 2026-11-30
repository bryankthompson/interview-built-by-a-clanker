import type { FastifyInstance } from "fastify";
import { db } from "../db.js";

export async function personaRoutes(app: FastifyInstance) {
  app.get("/personas", async (request, reply) => {
    const query = request.query as Record<string, string | undefined>;
    const price = (v?: string) => (v === undefined || v === "" ? undefined : Number(v));
    const minPrice = price(query.minPrice);
    const maxPrice = price(query.maxPrice);
    if (Number.isNaN(minPrice) || Number.isNaN(maxPrice)) {
      return reply.status(400).send({ error: "minPrice and maxPrice must be numbers" });
    }
    const filters = {
      q: query.q,
      specialty: query.specialty,
      tier: query.tier,
      minPrice,
      maxPrice,
      sort: query.sort,
    };

    return db.personas.search(filters);
  });

  app.get<{ Params: { id: string } }>("/personas/:id", async (request, reply) => {
    const persona = db.personas.getById(request.params.id);
    if (!persona) {
      return reply.status(404).send({ error: "Persona not found" });
    }
    return persona;
  });
}
