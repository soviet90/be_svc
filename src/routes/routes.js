import {test} from "../controllers/testController.js";
import { login , authorize} from "../controllers/authController.js";

async function routes(apps){

    apps.get("/", {
        preHandler: [apps.authenticate]
    },async (request, reply) => {
        return { message: "Hello World!" };
    });


    apps.post("/api/post/test", {
        preHandler: [apps.authenticate, authorize(["ADMIN"])
        ]
    },async (request, reply) => {
        const { name, email } = request.body;
        reply.send(await test(name, email));
    });

    apps.post("/api/post/login", async (request, reply) => {
        const result = await login(request);
        reply.send(result);
    });
}

export default routes;