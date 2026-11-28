import Fastify from "fastify";
import dotenv from "dotenv";
import jwt from "@fastify/jwt";
import routes from "./src/routes/routes.js";

dotenv.config();

const fastify = Fastify({
    logger: true,
});

fastify.decorate("authenticate", async (request, reply) => {
    try {
        await request.jwtVerify();
    } catch (err) {
        console.error(err);
        reply.status(401).send({ error: "Unauthorized" });
    }
});

const start = async () => {
    await fastify.register(jwt, {
        secret: process.env.JWT_SECRET || "default_secret"
    });

    await fastify.register(routes);
    await fastify.listen({ port: process.env.PORT || 3000, host: '0.0.0.0' });
};

start();